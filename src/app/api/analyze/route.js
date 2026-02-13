import { NextResponse } from 'next/server';
import { analyzeProfile } from '@/lib/scoring';

const GITHUB_API = 'https://api.github.com';

async function fetchGitHub(endpoint) {
    const headers = {
        'Accept': 'application/vnd.github.v3+json',
        'User-Agent': 'GitProfile-Analyzer',
    };

    // If a GitHub token is available, use it for higher rate limits
    if (process.env.GITHUB_TOKEN) {
        headers['Authorization'] = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const res = await fetch(`${GITHUB_API}${endpoint}`, { headers, next: { revalidate: 300 } });

    if (res.status === 404) return null;
    if (res.status === 403) {
        const remaining = res.headers.get('X-RateLimit-Remaining');
        if (remaining === '0') {
            throw new Error('RATE_LIMITED');
        }
    }
    if (!res.ok) throw new Error(`GitHub API error: ${res.status}`);
    return res.json();
}

async function fetchReadme(owner, repo) {
    try {
        const data = await fetchGitHub(`/repos/${owner}/${repo}/readme`);
        if (data && data.content) {
            return Buffer.from(data.content, 'base64').toString('utf-8');
        }
        return null;
    } catch {
        return null;
    }
}

async function fetchRepoContents(owner, repo) {
    try {
        const data = await fetchGitHub(`/repos/${owner}/${repo}/contents`);
        return data || [];
    } catch {
        return [];
    }
}

async function fetchLanguages(owner, repo) {
    try {
        const data = await fetchGitHub(`/repos/${owner}/${repo}/languages`);
        return data || {};
    } catch {
        return {};
    }
}

export async function POST(request) {
    try {
        const { username } = await request.json();

        if (!username || typeof username !== 'string') {
            return NextResponse.json({ error: 'Username is required' }, { status: 400 });
        }

        const cleanUsername = username.trim().replace(/^@/, '');

        // 1. Fetch user profile
        const profile = await fetchGitHub(`/users/${cleanUsername}`);
        if (!profile) {
            return NextResponse.json({ error: 'User not found. Please check the username and try again.' }, { status: 404 });
        }

        // 2. Fetch all public repos (up to 100)
        const rawRepos = await fetchGitHub(`/users/${cleanUsername}/repos?per_page=100&sort=updated&type=owner`);
        if (!rawRepos) {
            return NextResponse.json({ error: 'Could not fetch repositories.' }, { status: 500 });
        }

        // 3. Fetch public events
        const events = await fetchGitHub(`/users/${cleanUsername}/events/public?per_page=100`) || [];

        // 4. Enrich repos with additional data (parallel, batched)
        const repoLimit = Math.min(rawRepos.length, 30); // Limit detailed analysis to top 30 repos
        const enrichedRepos = await Promise.all(
            rawRepos.slice(0, repoLimit).map(async (repo) => {
                const [readmeContent, contents, languageBreakdown] = await Promise.all([
                    fetchReadme(cleanUsername, repo.name),
                    fetchRepoContents(cleanUsername, repo.name),
                    fetchLanguages(cleanUsername, repo.name),
                ]);

                const fileNames = contents.map ? contents.map(c => c.name.toLowerCase()) : [];

                return {
                    name: repo.name,
                    description: repo.description,
                    language: repo.language,
                    stargazers_count: repo.stargazers_count,
                    forks_count: repo.forks_count,
                    watchers_count: repo.watchers_count,
                    open_issues_count: repo.open_issues_count,
                    size: repo.size,
                    fork: repo.fork,
                    created_at: repo.created_at,
                    updated_at: repo.updated_at,
                    pushed_at: repo.pushed_at,
                    topics: repo.topics || [],
                    license: repo.license ? repo.license.spdx_id : null,
                    homepage: repo.homepage,
                    default_branch: repo.default_branch,
                    html_url: repo.html_url,
                    // Enriched data
                    hasReadme: !!readmeContent,
                    readmeContent: readmeContent ? readmeContent.substring(0, 5000) : null, // Limit README size
                    readmeLength: readmeContent ? readmeContent.length : 0,
                    hasGitignore: fileNames.includes('.gitignore'),
                    hasPackageConfig: fileNames.some(f =>
                        ['package.json', 'requirements.txt', 'setup.py', 'cargo.toml', 'go.mod', 'pom.xml', 'build.gradle', 'gemfile', 'composer.json', 'pyproject.toml'].includes(f)
                    ),
                    languageBreakdown,
                    fileCount: contents.length || 0,
                };
            })
        );

        // Include non-enriched repos too (just basic data)
        const remainingRepos = rawRepos.slice(repoLimit).map(repo => ({
            name: repo.name,
            description: repo.description,
            language: repo.language,
            stargazers_count: repo.stargazers_count,
            forks_count: repo.forks_count,
            watchers_count: repo.watchers_count,
            open_issues_count: repo.open_issues_count,
            size: repo.size,
            fork: repo.fork,
            created_at: repo.created_at,
            updated_at: repo.updated_at,
            pushed_at: repo.pushed_at,
            topics: repo.topics || [],
            license: repo.license ? repo.license.spdx_id : null,
            homepage: repo.homepage,
            html_url: repo.html_url,
            hasReadme: false,
            readmeContent: null,
            readmeLength: 0,
            hasGitignore: false,
            hasPackageConfig: false,
            languageBreakdown: {},
            fileCount: 0,
        }));

        const allRepos = [...enrichedRepos, ...remainingRepos];

        // 5. Run scoring engine
        const analysis = analyzeProfile(allRepos, events, profile);

        // 6. Build activity heatmap data from events
        const heatmapData = {};
        events.forEach(event => {
            const date = event.created_at.split('T')[0];
            heatmapData[date] = (heatmapData[date] || 0) + 1;
        });

        // 7. Build language stats
        const languageStats = {};
        allRepos.forEach(repo => {
            if (repo.languageBreakdown) {
                Object.entries(repo.languageBreakdown).forEach(([lang, bytes]) => {
                    languageStats[lang] = (languageStats[lang] || 0) + bytes;
                });
            } else if (repo.language) {
                languageStats[repo.language] = (languageStats[repo.language] || 0) + (repo.size * 1024);
            }
        });

        return NextResponse.json({
            profile: {
                login: profile.login,
                name: profile.name,
                avatar_url: profile.avatar_url,
                bio: profile.bio,
                location: profile.location,
                blog: profile.blog,
                company: profile.company,
                followers: profile.followers,
                following: profile.following,
                public_repos: profile.public_repos,
                created_at: profile.created_at,
                html_url: profile.html_url,
                twitter_username: profile.twitter_username,
            },
            analysis,
            repos: allRepos.map(r => ({
                name: r.name,
                description: r.description,
                language: r.language,
                stars: r.stargazers_count,
                forks: r.forks_count,
                size: r.size,
                fork: r.fork,
                topics: r.topics,
                license: r.license,
                homepage: r.homepage,
                html_url: r.html_url,
                hasReadme: r.hasReadme,
                readmeScore: r.readmeScore || 0,
                pushed_at: r.pushed_at,
                created_at: r.created_at,
            })),
            heatmapData,
            languageStats,
            totalRepos: rawRepos.length,
        });

    } catch (error) {
        console.error('Analysis error:', error);

        if (error.message === 'RATE_LIMITED') {
            return NextResponse.json({
                error: 'GitHub API rate limit exceeded. Please try again in a few minutes, or add a GITHUB_TOKEN to .env.local for higher limits.'
            }, { status: 429 });
        }

        return NextResponse.json({
            error: 'An error occurred while analyzing the profile. Please try again.'
        }, { status: 500 });
    }
}

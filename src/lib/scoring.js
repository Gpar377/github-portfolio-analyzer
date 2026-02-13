/**
 * GitHub Portfolio Scoring Engine
 * Analyzes GitHub profiles across 6 dimensions to produce a recruiter-ready score.
 */

// ─── Dimension Weights ────────────────────────────────────────────────
const WEIGHTS = {
  documentation: 0.25,
  codeStructure: 0.20,
  activityConsistency: 0.20,
  repoOrganization: 0.15,
  projectImpact: 0.10,
  technicalDepth: 0.10,
};

// ─── Letter Grade Mapping ─────────────────────────────────────────────
function getLetterGrade(score) {
  if (score >= 95) return 'S';
  if (score >= 85) return 'A';
  if (score >= 70) return 'B';
  if (score >= 55) return 'C';
  if (score >= 40) return 'D';
  return 'F';
}

// ─── 1. Documentation Quality (25%) ─────────────────────────────────
function scoreDocumentation(repos) {
  if (!repos.length) return { score: 0, details: [], tips: [] };

  const details = [];
  const tips = [];
  let totalScore = 0;

  const reposWithReadme = repos.filter(r => r.hasReadme);
  const readmeRatio = reposWithReadme.length / repos.length;
  details.push(`${reposWithReadme.length}/${repos.length} repos have a README`);

  // README presence (30% of this dimension)
  totalScore += readmeRatio * 30;

  // README quality - length and sections (40% of this dimension)
  let avgReadmeQuality = 0;
  const readmeRepos = repos.filter(r => r.readmeContent);
  if (readmeRepos.length > 0) {
    readmeRepos.forEach(r => {
      let quality = 0;
      const content = r.readmeContent || '';
      const len = content.length;

      // Length scoring
      if (len > 2000) quality += 25;
      else if (len > 1000) quality += 20;
      else if (len > 500) quality += 15;
      else if (len > 100) quality += 8;

      // Section detection
      const sections = ['install', 'usage', 'feature', 'getting started', 'api', 'contribut', 'license', 'screenshot', 'demo', 'setup', 'config', 'require', 'depend'];
      const foundSections = sections.filter(s => content.toLowerCase().includes(s));
      quality += Math.min(foundSections.length * 3, 25);

      // Has headers
      const headerCount = (content.match(/^#{1,3}\s/gm) || []).length;
      if (headerCount >= 3) quality += 15;
      else if (headerCount >= 1) quality += 8;

      // Has code blocks
      if (content.includes('```')) quality += 10;

      // Has badges
      if (content.includes('![') || content.includes('badge')) quality += 5;

      // Has images/screenshots
      if (content.match(/!\[.*\]\(.*\.(png|jpg|gif|svg)/i)) quality += 10;

      // Has links
      const linkCount = (content.match(/\[.*\]\(.*\)/g) || []).length;
      if (linkCount >= 3) quality += 5;

      r.readmeScore = Math.min(quality, 100);
      avgReadmeQuality += r.readmeScore;
    });
    avgReadmeQuality /= readmeRepos.length;
    details.push(`Average README quality: ${Math.round(avgReadmeQuality)}/100`);
  }
  totalScore += (avgReadmeQuality / 100) * 40;

  // Repo descriptions (30% of this dimension)
  const reposWithDesc = repos.filter(r => r.description && r.description.trim().length > 10);
  const descRatio = reposWithDesc.length / repos.length;
  totalScore += descRatio * 30;
  details.push(`${reposWithDesc.length}/${repos.length} repos have meaningful descriptions`);

  // Tips
  if (readmeRatio < 0.8) tips.push('Add README files to all repositories — this is the first thing recruiters see');
  if (avgReadmeQuality < 50) tips.push('Enhance READMEs with installation steps, usage examples, screenshots, and badges');
  if (descRatio < 0.7) tips.push('Add descriptive one-liner descriptions to all repositories');

  const reposWithoutReadme = repos.filter(r => !r.hasReadme).map(r => r.name);
  if (reposWithoutReadme.length > 0) {
    tips.push(`These repos are missing READMEs: ${reposWithoutReadme.slice(0, 5).join(', ')}${reposWithoutReadme.length > 5 ? ` and ${reposWithoutReadme.length - 5} more` : ''}`);
  }

  return { score: Math.round(totalScore), details, tips };
}

// ─── 2. Code Structure & Best Practices (20%) ──────────────────────
function scoreCodeStructure(repos) {
  if (!repos.length) return { score: 0, details: [], tips: [] };

  const details = [];
  const tips = [];
  let totalScore = 0;

  // .gitignore presence
  const withGitignore = repos.filter(r => r.hasGitignore);
  const gitignoreRatio = withGitignore.length / repos.length;
  totalScore += gitignoreRatio * 20;
  details.push(`${withGitignore.length}/${repos.length} repos have .gitignore`);

  // License presence
  const withLicense = repos.filter(r => r.license);
  const licenseRatio = withLicense.length / repos.length;
  totalScore += licenseRatio * 15;
  details.push(`${withLicense.length}/${repos.length} repos have a license`);

  // Package manager / project config files
  const withConfig = repos.filter(r => r.hasPackageConfig);
  const configRatio = repos.length > 0 ? withConfig.length / repos.length : 0;
  totalScore += configRatio * 20;

  // Not forked (original work)
  const originalRepos = repos.filter(r => !r.fork);
  const originalRatio = originalRepos.length / repos.length;
  totalScore += originalRatio * 15;
  details.push(`${originalRepos.length}/${repos.length} are original (not forked)`);

  // Repository size distribution (not too tiny, not bloated)
  const meaningfulRepos = repos.filter(r => r.size > 10); // > 10 KB
  const meaningfulRatio = meaningfulRepos.length / repos.length;
  totalScore += meaningfulRatio * 15;

  // Naming conventions (lowercase, hyphenated)
  const wellNamed = repos.filter(r => /^[a-z0-9][a-z0-9-_.]*$/.test(r.name));
  const namingRatio = wellNamed.length / repos.length;
  totalScore += namingRatio * 15;
  if (namingRatio < 0.7) details.push(`${repos.length - wellNamed.length} repos use non-standard naming conventions`);

  // Tips
  if (gitignoreRatio < 0.8) tips.push('Add .gitignore files to prevent committing build artifacts and dependencies');
  if (licenseRatio < 0.5) tips.push('Add licenses (MIT is a good default) to signal professionalism');
  if (originalRatio < 0.5) tips.push('Focus on original projects over forks — recruiters value original work');
  if (namingRatio < 0.7) tips.push('Use lowercase-hyphenated names for repositories (e.g., "my-cool-project")');

  return { score: Math.round(totalScore), details, tips };
}

// ─── 3. Activity Consistency (20%) ──────────────────────────────────
function scoreActivityConsistency(repos, events, profile) {
  const details = [];
  const tips = [];
  let totalScore = 0;

  // Recent activity (last 90 days)
  const now = new Date();
  const ninetyDaysAgo = new Date(now - 90 * 24 * 60 * 60 * 1000);
  const recentRepos = repos.filter(r => new Date(r.pushed_at) > ninetyDaysAgo);
  const recentRatio = repos.length > 0 ? Math.min(recentRepos.length / Math.max(repos.length * 0.3, 1), 1) : 0;
  totalScore += recentRatio * 25;
  details.push(`${recentRepos.length} repos updated in the last 90 days`);

  // Event frequency
  const pushEvents = events.filter(e => e.type === 'PushEvent');
  const eventScore = Math.min(pushEvents.length / 30, 1); // expect ~30 push events in recent history
  totalScore += eventScore * 25;
  details.push(`${pushEvents.length} push events in recent activity`);

  // Commit distribution across days of week (from events)
  const dayDistribution = new Array(7).fill(0);
  events.forEach(e => {
    const day = new Date(e.created_at).getDay();
    dayDistribution[day]++;
  });
  const activeDays = dayDistribution.filter(d => d > 0).length;
  const distributionScore = activeDays / 7;
  totalScore += distributionScore * 20;
  details.push(`Active on ${activeDays}/7 days of the week`);

  // Account age vs activity
  const accountAge = (now - new Date(profile.created_at)) / (365.25 * 24 * 60 * 60 * 1000);
  const repoRate = repos.length / Math.max(accountAge, 0.5);
  const rateScore = Math.min(repoRate / 10, 1);
  totalScore += rateScore * 15;

  // Streak - consecutive months with activity
  const monthSet = new Set();
  events.forEach(e => {
    const d = new Date(e.created_at);
    monthSet.add(`${d.getFullYear()}-${d.getMonth()}`);
  });
  const streakScore = Math.min(monthSet.size / 6, 1);
  totalScore += streakScore * 15;
  details.push(`Active in ${monthSet.size} different months recently`);

  // Tips
  if (recentRepos.length < 3) tips.push('Push commits regularly — even small updates show consistency to recruiters');
  if (activeDays < 4) tips.push('Try to spread your coding activity across more days of the week');
  if (pushEvents.length < 10) tips.push('Increase your commit frequency — aim for at least a few commits per week');

  return { score: Math.round(totalScore), details, tips };
}

// ─── 4. Repository Organization (15%) ───────────────────────────────
function scoreRepoOrganization(repos, profile) {
  if (!repos.length) return { score: 0, details: [], tips: [] };

  const details = [];
  const tips = [];
  let totalScore = 0;

  // Topics/tags
  const reposWithTopics = repos.filter(r => r.topics && r.topics.length > 0);
  const topicRatio = reposWithTopics.length / repos.length;
  totalScore += topicRatio * 25;
  details.push(`${reposWithTopics.length}/${repos.length} repos have topics/tags`);

  // Homepage URL set
  const reposWithHomepage = repos.filter(r => r.homepage && r.homepage.trim());
  const homepageRatio = reposWithHomepage.length / repos.length;
  totalScore += Math.min(homepageRatio * 3, 1) * 15;

  // Not too many empty/tiny repos (cleanup ratio)
  const substantialRepos = repos.filter(r => r.size > 50);
  const substantialRatio = substantialRepos.length / repos.length;
  totalScore += substantialRatio * 20;
  details.push(`${substantialRepos.length}/${repos.length} repos have substantial content`);

  // Profile completeness
  let profileScore = 0;
  if (profile.bio) profileScore += 20;
  if (profile.location) profileScore += 10;
  if (profile.blog) profileScore += 10;
  if (profile.name) profileScore += 10;
  if (profile.avatar_url && !profile.avatar_url.includes('identicon')) profileScore += 10;
  totalScore += (profileScore / 60) * 20;
  details.push(`Profile completeness: ${Math.round((profileScore / 60) * 100)}%`);

  // Variety of repo types (not all the same)
  const uniqueLanguages = new Set(repos.map(r => r.language).filter(Boolean));
  const diversityScore = Math.min(uniqueLanguages.size / 4, 1);
  totalScore += diversityScore * 20;

  // Tips
  if (topicRatio < 0.5) tips.push('Add topics/tags to repositories — it improves discoverability and shows thoughtfulness');
  if (!profile.bio) tips.push('Add a bio to your GitHub profile — a short tagline makes a strong first impression');
  if (substantialRatio < 0.6) tips.push('Archive or delete empty/toy repositories — quality over quantity');
  if (reposWithHomepage.length === 0) tips.push('Add live demo URLs to project homepages where applicable');

  return { score: Math.round(totalScore), details, tips };
}

// ─── 5. Project Impact & Real-World Relevance (10%) ────────────────
function scoreProjectImpact(repos) {
  if (!repos.length) return { score: 0, details: [], tips: [] };

  const details = [];
  const tips = [];
  let totalScore = 0;

  // Stars
  const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
  const starScore = Math.min(totalStars / 50, 1);
  totalScore += starScore * 30;
  details.push(`Total stars across all repos: ${totalStars}`);

  // Forks
  const totalForks = repos.reduce((sum, r) => sum + (r.forks_count || 0), 0);
  const forkScore = Math.min(totalForks / 20, 1);
  totalScore += forkScore * 20;
  details.push(`Total forks: ${totalForks}`);

  // Watchers
  const totalWatchers = repos.reduce((sum, r) => sum + (r.watchers_count || 0), 0);
  const watcherScore = Math.min(totalWatchers / 30, 1);
  totalScore += watcherScore * 10;

  // Has projects with open issues (community engagement)
  const reposWithIssues = repos.filter(r => r.open_issues_count > 0);
  const issueEngagement = Math.min(reposWithIssues.length / 3, 1);
  totalScore += issueEngagement * 15;

  // Repos that are not just tutorials/assignments
  const impactfulNames = repos.filter(r => {
    const name = (r.name + ' ' + (r.description || '')).toLowerCase();
    const tutorialWords = ['tutorial', 'assignment', 'homework', 'lab', 'exercise', 'test', 'practice', 'hello-world', 'helloworld'];
    return !tutorialWords.some(w => name.includes(w));
  });
  const impactRatio = impactfulNames.length / repos.length;
  totalScore += impactRatio * 25;
  details.push(`${impactfulNames.length}/${repos.length} repos appear to be real projects (not assignments)`);

  // Tips
  if (totalStars < 5) tips.push('Share your best projects on social media, dev communities, and forums to gain visibility');
  if (impactRatio < 0.7) tips.push('Rename tutorial/assignment repos or add context showing real-world application');
  tips.push('Add a "Why This Matters" section to READMEs explaining real-world relevance');

  return { score: Math.round(totalScore), details, tips };
}

// ─── 6. Technical Depth (10%) ───────────────────────────────────────
function scoreTechnicalDepth(repos) {
  if (!repos.length) return { score: 0, details: [], tips: [] };

  const details = [];
  const tips = [];
  let totalScore = 0;

  // Language diversity
  const languages = new Set(repos.map(r => r.language).filter(Boolean));
  const langScore = Math.min(languages.size / 5, 1);
  totalScore += langScore * 30;
  details.push(`Languages used: ${[...languages].join(', ') || 'None detected'}`);
  details.push(`Language diversity: ${languages.size} languages`);

  // Advanced language usage (not just HTML/CSS)
  const advancedLangs = ['Python', 'JavaScript', 'TypeScript', 'Java', 'Go', 'Rust', 'C++', 'C#', 'Kotlin', 'Swift', 'Ruby', 'Scala', 'Elixir'];
  const usesAdvanced = repos.filter(r => advancedLangs.includes(r.language));
  const advancedRatio = usesAdvanced.length / repos.length;
  totalScore += advancedRatio * 20;

  // Repo complexity (file count, size as proxy)
  const complexRepos = repos.filter(r => r.size > 500); // > 500 KB
  const complexityRatio = Math.min(complexRepos.length / 3, 1);
  totalScore += complexityRatio * 20;
  details.push(`${complexRepos.length} repos with substantial codebase size`);

  // Multiple file types / full-stack indicators
  const allLanguages = {};
  repos.forEach(r => {
    if (r.languageBreakdown) {
      Object.entries(r.languageBreakdown).forEach(([lang, bytes]) => {
        allLanguages[lang] = (allLanguages[lang] || 0) + bytes;
      });
    }
  });
  const totalBytes = Object.values(allLanguages).reduce((s, v) => s + v, 0);
  const significantLangs = Object.entries(allLanguages).filter(([, bytes]) => bytes / totalBytes > 0.05).length;
  const fullStackScore = Math.min(significantLangs / 4, 1);
  totalScore += fullStackScore * 30;

  // Tips
  if (languages.size < 3) tips.push('Explore projects in different languages to demonstrate versatility');
  if (complexRepos.length < 2) tips.push('Build at least 2 substantial projects that go beyond simple scripts');
  if (significantLangs < 3) tips.push('Work on full-stack projects to show breadth across frontend, backend, and data');

  return { score: Math.round(totalScore), details, tips };
}

// ─── Generate Strengths ───────────────────────────────────────────────
function generateStrengths(scores, repos, profile) {
  const strengths = [];

  if (scores.documentation.score >= 70) {
    strengths.push({
      title: 'Strong Documentation',
      description: 'Your repositories are well-documented with informative READMEs. Recruiters can quickly understand your projects.',
      icon: '📝'
    });
  }

  if (scores.activityConsistency.score >= 70) {
    strengths.push({
      title: 'Consistent Activity',
      description: 'You maintain regular coding activity, showing dedication and discipline — a key signal for recruiters.',
      icon: '📈'
    });
  }

  if (scores.technicalDepth.score >= 70) {
    strengths.push({
      title: 'Technical Versatility',
      description: 'You work across multiple languages and technologies, demonstrating adaptability.',
      icon: '🔧'
    });
  }

  if (scores.codeStructure.score >= 70) {
    strengths.push({
      title: 'Professional Code Practices',
      description: 'Your repos follow best practices with proper .gitignore, licenses, and project structure.',
      icon: '✅'
    });
  }

  if (scores.projectImpact.score >= 60) {
    strengths.push({
      title: 'Community Impact',
      description: 'Your projects have gained stars and forks, showing real community interest and value.',
      icon: '⭐'
    });
  }

  if (scores.repoOrganization.score >= 70) {
    strengths.push({
      title: 'Well-Organized Profile',
      description: 'Your profile and repositories are well-organized with topics, descriptions, and a complete bio.',
      icon: '🗂️'
    });
  }

  const originalRepos = repos.filter(r => !r.fork);
  if (originalRepos.length >= repos.length * 0.8) {
    strengths.push({
      title: 'Original Work',
      description: `${Math.round((originalRepos.length / repos.length) * 100)}% of your repositories are original — recruiters love seeing authentic projects.`,
      icon: '💡'
    });
  }

  if (profile.followers >= 10) {
    strengths.push({
      title: 'Growing Network',
      description: `${profile.followers} followers shows you're building a presence in the developer community.`,
      icon: '👥'
    });
  }

  return strengths;
}

// ─── Generate Red Flags ──────────────────────────────────────────────
function generateRedFlags(scores, repos, profile) {
  const redFlags = [];

  if (scores.documentation.score < 40) {
    redFlags.push({
      title: 'Missing Documentation',
      description: 'Most repositories lack proper READMEs. Recruiters may skip your profile entirely.',
      severity: 'high',
      icon: '🚩'
    });
  }

  if (scores.activityConsistency.score < 30) {
    redFlags.push({
      title: 'Inactive Profile',
      description: 'Very little recent activity. This signals to recruiters that you may not be actively coding.',
      severity: 'high',
      icon: '⏸️'
    });
  }

  const forkRatio = repos.filter(r => r.fork).length / repos.length;
  if (forkRatio > 0.5) {
    redFlags.push({
      title: 'Too Many Forks',
      description: `${Math.round(forkRatio * 100)}% of your repos are forks. Recruiters want to see original work.`,
      severity: 'medium',
      icon: '🔀'
    });
  }

  if (scores.codeStructure.score < 40) {
    redFlags.push({
      title: 'Poor Project Structure',
      description: 'Missing .gitignore files, licenses, or config files suggests lack of professional practices.',
      severity: 'medium',
      icon: '📁'
    });
  }

  const emptyRepos = repos.filter(r => r.size < 10);
  if (emptyRepos.length > repos.length * 0.3) {
    redFlags.push({
      title: 'Empty or Minimal Repositories',
      description: `${emptyRepos.length} repos appear empty or minimal. This clutters your profile.`,
      severity: 'medium',
      icon: '📭'
    });
  }

  if (!profile.bio) {
    redFlags.push({
      title: 'No Profile Bio',
      description: 'Your GitHub profile has no bio. This is the first thing recruiters read.',
      severity: 'low',
      icon: '👤'
    });
  }

  if (scores.technicalDepth.score < 30) {
    redFlags.push({
      title: 'Limited Technical Range',
      description: 'Your projects use very few languages or technologies. Diversify to show adaptability.',
      severity: 'medium',
      icon: '📉'
    });
  }

  return redFlags;
}

// ─── Generate Recommendations ────────────────────────────────────────
function generateRecommendations(scores, repos, profile) {
  const recs = [];

  // Priority 1: Documentation
  if (scores.documentation.score < 70) {
    const worstReadmeRepos = repos
      .filter(r => !r.fork)
      .sort((a, b) => (a.readmeScore || 0) - (b.readmeScore || 0))
      .slice(0, 3);

    recs.push({
      title: 'Upgrade Your READMEs',
      impact: 'High',
      description: 'Add structured READMEs with: project overview, tech stack badges, installation steps, usage examples, screenshots/GIFs, and a "What I Learned" section.',
      repos: worstReadmeRepos.map(r => r.name),
      category: 'documentation'
    });
  }

  // Priority 2: Activity
  if (scores.activityConsistency.score < 60) {
    recs.push({
      title: 'Build a Coding Routine',
      impact: 'High',
      description: 'Commit code at least 4-5 days per week, even if small. Use a "100 days of code" challenge, contribute to open source, or maintain a personal project blog with code updates.',
      repos: [],
      category: 'activity'
    });
  }

  // Priority 3: Profile polish
  if (scores.repoOrganization.score < 60) {
    recs.push({
      title: 'Polish Your GitHub Profile',
      impact: 'High',
      description: 'Add a professional bio, profile picture, location, and website link. Create a profile README (special repo: username/username) with an introduction, skills, and featured projects.',
      repos: [],
      category: 'organization'
    });
  }

  // Pin best repos
  const bestRepos = repos
    .filter(r => !r.fork && r.size > 50)
    .sort((a, b) => (b.stargazers_count + b.forks_count * 2) - (a.stargazers_count + a.forks_count * 2))
    .slice(0, 6);

  if (bestRepos.length > 0) {
    recs.push({
      title: 'Pin Your Best Work',
      impact: 'Medium',
      description: 'Pin your top 6 repositories to your profile. Choose projects that showcase different skills and have strong READMEs.',
      repos: bestRepos.map(r => r.name),
      category: 'organization'
    });
  }

  // Add topics
  const reposWithoutTopics = repos.filter(r => !r.fork && (!r.topics || r.topics.length === 0));
  if (reposWithoutTopics.length > repos.length * 0.3) {
    recs.push({
      title: 'Add Topics to Repositories',
      impact: 'Medium',
      description: 'Add relevant topics/tags to your repos (e.g., "react", "machine-learning", "api"). This helps recruiters filter by technology and improves discoverability.',
      repos: reposWithoutTopics.slice(0, 5).map(r => r.name),
      category: 'organization'
    });
  }

  // Archive cleanup
  const tinyRepos = repos.filter(r => !r.fork && r.size < 10 && !r.stargazers_count);
  if (tinyRepos.length > 2) {
    recs.push({
      title: 'Clean Up Small Repos',
      impact: 'Medium',
      description: 'Archive or delete empty/minimal repositories. A focused portfolio with 8-12 strong projects is better than 30 empty ones.',
      repos: tinyRepos.slice(0, 5).map(r => r.name),
      category: 'organization'
    });
  }

  // Add live demos
  const deployableRepos = repos.filter(r => {
    const lang = (r.language || '').toLowerCase();
    return ['javascript', 'typescript', 'html', 'css', 'python'].includes(lang) && !r.homepage;
  });
  if (deployableRepos.length > 0) {
    recs.push({
      title: 'Deploy Live Demos',
      impact: 'Medium',
      description: 'Host your web projects on Vercel, Netlify, or GitHub Pages. Add the live URL to the repo homepage. Recruiters love clicking through working demos.',
      repos: deployableRepos.slice(0, 3).map(r => r.name),
      category: 'impact'
    });
  }

  // License
  if (scores.codeStructure.score < 60) {
    const unlicensedRepos = repos.filter(r => !r.fork && !r.license);
    if (unlicensedRepos.length > repos.length * 0.5) {
      recs.push({
        title: 'Add Licenses',
        impact: 'Low',
        description: 'Add an MIT or Apache 2.0 license to your projects. It signals professionalism and makes your code easy to use by others.',
        repos: unlicensedRepos.slice(0, 5).map(r => r.name),
        category: 'structure'
      });
    }
  }

  // Technical depth
  if (scores.technicalDepth.score < 50) {
    recs.push({
      title: 'Diversify Your Tech Stack',
      impact: 'Medium',
      description: 'Build projects in different languages and frameworks. Try a backend API, a data analysis project, a mobile app, or a CLI tool to show versatility.',
      repos: [],
      category: 'depth'
    });
  }

  return recs.slice(0, 8); // Max 8 recommendations
}

// ─── Main Scoring Function ──────────────────────────────────────────
export function analyzeProfile(repos, events, profile) {
  const scores = {
    documentation: scoreDocumentation(repos),
    codeStructure: scoreCodeStructure(repos),
    activityConsistency: scoreActivityConsistency(repos, events, profile),
    repoOrganization: scoreRepoOrganization(repos, profile),
    projectImpact: scoreProjectImpact(repos),
    technicalDepth: scoreTechnicalDepth(repos),
  };

  // Calculate weighted overall score
  const overallScore = Math.round(
    scores.documentation.score * WEIGHTS.documentation +
    scores.codeStructure.score * WEIGHTS.codeStructure +
    scores.activityConsistency.score * WEIGHTS.activityConsistency +
    scores.repoOrganization.score * WEIGHTS.repoOrganization +
    scores.projectImpact.score * WEIGHTS.projectImpact +
    scores.technicalDepth.score * WEIGHTS.technicalDepth
  );

  const grade = getLetterGrade(overallScore);
  const strengths = generateStrengths(scores, repos, profile);
  const redFlags = generateRedFlags(scores, repos, profile);
  const recommendations = generateRecommendations(scores, repos, profile);

  return {
    overallScore,
    grade,
    dimensions: {
      documentation: { ...scores.documentation, label: 'Documentation Quality', weight: '25%', icon: '📝' },
      codeStructure: { ...scores.codeStructure, label: 'Code Structure', weight: '20%', icon: '🏗️' },
      activityConsistency: { ...scores.activityConsistency, label: 'Activity Consistency', weight: '20%', icon: '📊' },
      repoOrganization: { ...scores.repoOrganization, label: 'Repo Organization', weight: '15%', icon: '🗂️' },
      projectImpact: { ...scores.projectImpact, label: 'Project Impact', weight: '10%', icon: '🌟' },
      technicalDepth: { ...scores.technicalDepth, label: 'Technical Depth', weight: '10%', icon: '🔬' },
    },
    strengths,
    redFlags,
    recommendations,
  };
}

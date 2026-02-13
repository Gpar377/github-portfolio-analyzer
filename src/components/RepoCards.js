'use client';

import styles from './RepoCards.module.css';

const LANG_COLORS = {
    JavaScript: '#f7df1e',
    TypeScript: '#3178c6',
    Python: '#3572A5',
    Java: '#b07219',
    'C++': '#f34b7d',
    'C#': '#239120',
    Go: '#00ADD8',
    Rust: '#dea584',
    Ruby: '#CC342D',
    PHP: '#4F5D95',
    Swift: '#FA7343',
    Kotlin: '#A97BFF',
    HTML: '#e34c26',
    CSS: '#563d7c',
    Shell: '#89e051',
    Dart: '#00B4AB',
    Jupyter: '#F37626',
    R: '#198CE7',
    Vue: '#41b883',
    Svelte: '#ff3e00',
};

function getTimeSince(dateStr) {
    const diff = Date.now() - new Date(dateStr).getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 30) return `${days}d ago`;
    if (days < 365) return `${Math.floor(days / 30)}mo ago`;
    return `${Math.floor(days / 365)}y ago`;
}

function getScoreTier(score) {
    if (score >= 70) return { label: 'Strong', className: 'tierStrong' };
    if (score >= 40) return { label: 'Fair', className: 'tierFair' };
    return { label: 'Weak', className: 'tierWeak' };
}

export default function RepoCards({ repos }) {
    // Sort by a combination of stars, readme score, and recency
    const sortedRepos = [...repos]
        .filter(r => !r.fork)
        .sort((a, b) => {
            const scoreA = (a.stars * 3) + (a.readmeScore || 0) + (a.size > 50 ? 20 : 0);
            const scoreB = (b.stars * 3) + (b.readmeScore || 0) + (b.size > 50 ? 20 : 0);
            return scoreB - scoreA;
        })
        .slice(0, 12);

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h3 className={styles.title}>
                    <span className={styles.titleIcon}>📦</span>
                    Repository Analysis
                </h3>
                <p className={styles.subtitle}>
                    {repos.filter(r => !r.fork).length} original repos analyzed
                </p>
            </div>

            <div className={styles.grid}>
                {sortedRepos.map((repo, i) => {
                    const langColor = LANG_COLORS[repo.language] || '#6b6b80';
                    const tier = getScoreTier(repo.readmeScore || 0);

                    return (
                        <a
                            href={repo.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            key={repo.name}
                            className={styles.card}
                            style={{ animationDelay: `${i * 0.05}s` }}
                        >
                            <div className={styles.cardTop}>
                                <div className={styles.repoName}>
                                    <svg viewBox="0 0 16 16" fill="currentColor" width="14" height="14" className={styles.repoIcon}>
                                        <path d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 110-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1h-8a1 1 0 00-1 1v6.708A2.486 2.486 0 014.5 9h8.5V1.5zM5 12.25v3.25a.25.25 0 00.4.2l1.45-1.087a.25.25 0 01.3 0L8.6 15.7a.25.25 0 00.4-.2v-3.25a.25.25 0 00-.25-.25h-3.5a.25.25 0 00-.25.25z" />
                                    </svg>
                                    <span className={styles.nameText}>{repo.name}</span>
                                </div>
                                {repo.readmeScore > 0 && (
                                    <span className={`${styles.tier} ${styles[tier.className]}`}>
                                        {tier.label}
                                    </span>
                                )}
                            </div>

                            {repo.description && (
                                <p className={styles.description}>{repo.description}</p>
                            )}

                            <div className={styles.cardMeta}>
                                {repo.language && (
                                    <span className={styles.language}>
                                        <span className={styles.langDot} style={{ background: langColor }} />
                                        {repo.language}
                                    </span>
                                )}
                                {repo.stars > 0 && (
                                    <span className={styles.metaItem}>⭐ {repo.stars}</span>
                                )}
                                {repo.forks > 0 && (
                                    <span className={styles.metaItem}>🔀 {repo.forks}</span>
                                )}
                                <span className={styles.metaItem}>
                                    {repo.hasReadme ? '📝 README' : '❌ No README'}
                                </span>
                            </div>

                            <div className={styles.cardBottom}>
                                {repo.topics && repo.topics.length > 0 && (
                                    <div className={styles.topics}>
                                        {repo.topics.slice(0, 3).map(t => (
                                            <span key={t} className={styles.topic}>{t}</span>
                                        ))}
                                        {repo.topics.length > 3 && (
                                            <span className={styles.topicMore}>+{repo.topics.length - 3}</span>
                                        )}
                                    </div>
                                )}
                                <span className={styles.updated}>{getTimeSince(repo.pushed_at)}</span>
                            </div>
                        </a>
                    );
                })}
            </div>
        </div>
    );
}

'use client';

import styles from './ProfileHeader.module.css';

export default function ProfileHeader({ profile }) {
    const joinDate = new Date(profile.created_at);
    const joinYear = joinDate.getFullYear();
    const joinMonth = joinDate.toLocaleString('default', { month: 'long' });

    return (
        <div className={styles.header}>
            <div className={styles.avatarWrapper}>
                <img
                    src={profile.avatar_url}
                    alt={profile.name || profile.login}
                    className={styles.avatar}
                    width={100}
                    height={100}
                />
                <div className={styles.avatarRing} />
            </div>

            <div className={styles.info}>
                <div className={styles.nameRow}>
                    <h2 className={styles.name}>{profile.name || profile.login}</h2>
                    <a href={profile.html_url} target="_blank" rel="noopener noreferrer" className={styles.githubLink}>
                        <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                            <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </a>
                </div>
                <p className={styles.username}>@{profile.login}</p>
                {profile.bio && <p className={styles.bio}>{profile.bio}</p>}

                <div className={styles.meta}>
                    {profile.location && (
                        <span className={styles.metaItem}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" />
                                <circle cx="12" cy="10" r="3" />
                            </svg>
                            {profile.location}
                        </span>
                    )}
                    {profile.company && (
                        <span className={styles.metaItem}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
                                <path d="M20 21V5a2 2 0 00-2-2H6a2 2 0 00-2 2v16m16 0h2M4 21H2m14-14h.01M6 11h.01M10 11h.01M14 7h.01M10 7h.01M6 7h.01" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            {profile.company}
                        </span>
                    )}
                    <span className={styles.metaItem}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                            <line x1="16" y1="2" x2="16" y2="6" />
                            <line x1="8" y1="2" x2="8" y2="6" />
                            <line x1="3" y1="10" x2="21" y2="10" />
                        </svg>
                        Joined {joinMonth} {joinYear}
                    </span>
                </div>

                <div className={styles.stats}>
                    <div className={styles.stat}>
                        <span className={styles.statValue}>{profile.public_repos}</span>
                        <span className={styles.statLabel}>Repos</span>
                    </div>
                    <div className={styles.statDivider} />
                    <div className={styles.stat}>
                        <span className={styles.statValue}>{profile.followers}</span>
                        <span className={styles.statLabel}>Followers</span>
                    </div>
                    <div className={styles.statDivider} />
                    <div className={styles.stat}>
                        <span className={styles.statValue}>{profile.following}</span>
                        <span className={styles.statLabel}>Following</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

'use client';

import styles from './Recommendations.module.css';

const IMPACT_COLORS = {
    'High': { bg: 'rgba(239, 68, 68, 0.12)', color: '#f87171', border: 'rgba(239, 68, 68, 0.3)' },
    'Medium': { bg: 'rgba(245, 158, 11, 0.12)', color: '#fbbf24', border: 'rgba(245, 158, 11, 0.3)' },
    'Low': { bg: 'rgba(107, 107, 128, 0.12)', color: '#a0a0b8', border: 'rgba(107, 107, 128, 0.3)' },
};

const CATEGORY_ICONS = {
    documentation: '📝',
    activity: '📈',
    organization: '🗂️',
    structure: '🏗️',
    impact: '🌟',
    depth: '🔬',
};

export default function Recommendations({ recommendations }) {
    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h3 className={styles.title}>
                    <span className={styles.titleIcon}>💡</span>
                    Actionable Recommendations
                </h3>
                <p className={styles.subtitle}>Prioritized steps to make your profile recruiter-ready</p>
            </div>

            <div className={styles.list}>
                {recommendations.map((rec, i) => {
                    const impact = IMPACT_COLORS[rec.impact] || IMPACT_COLORS['Medium'];
                    const icon = CATEGORY_ICONS[rec.category] || '📋';

                    return (
                        <div key={i} className={styles.card} style={{ animationDelay: `${i * 0.1}s` }}>
                            <div className={styles.cardLeft}>
                                <span className={styles.number}>{String(i + 1).padStart(2, '0')}</span>
                                <div className={styles.connector} />
                            </div>

                            <div className={styles.cardContent}>
                                <div className={styles.cardHeader}>
                                    <span className={styles.cardIcon}>{icon}</span>
                                    <h4 className={styles.cardTitle}>{rec.title}</h4>
                                    <span
                                        className={styles.impactBadge}
                                        style={{ background: impact.bg, color: impact.color, borderColor: impact.border }}
                                    >
                                        {rec.impact} Impact
                                    </span>
                                </div>

                                <p className={styles.cardDesc}>{rec.description}</p>

                                {rec.repos && rec.repos.length > 0 && (
                                    <div className={styles.repoTags}>
                                        <span className={styles.repoTagLabel}>Apply to:</span>
                                        {rec.repos.map((repo, j) => (
                                            <span key={j} className={styles.repoTag}>{repo}</span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

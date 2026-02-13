'use client';

import styles from './StrengthsRedFlags.module.css';

export default function StrengthsRedFlags({ strengths, redFlags }) {
    return (
        <div className={styles.container}>
            {/* Strengths */}
            <div className={styles.column}>
                <div className={styles.columnHeader}>
                    <span className={styles.headerIcon}>✅</span>
                    <h3 className={styles.headerTitle}>Strengths</h3>
                    <span className={styles.headerCount}>{strengths.length}</span>
                </div>
                <div className={styles.cards}>
                    {strengths.length > 0 ? (
                        strengths.map((s, i) => (
                            <div key={i} className={`${styles.card} ${styles.strengthCard}`} style={{ animationDelay: `${i * 0.1}s` }}>
                                <span className={styles.cardIcon}>{s.icon}</span>
                                <div className={styles.cardContent}>
                                    <h4 className={styles.cardTitle}>{s.title}</h4>
                                    <p className={styles.cardDesc}>{s.description}</p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className={styles.emptyState}>
                            <p>No notable strengths detected yet. Follow the recommendations below to improve!</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Red Flags */}
            <div className={styles.column}>
                <div className={styles.columnHeader}>
                    <span className={styles.headerIcon}>⚠️</span>
                    <h3 className={styles.headerTitle}>Red Flags</h3>
                    <span className={`${styles.headerCount} ${styles.headerCountRed}`}>{redFlags.length}</span>
                </div>
                <div className={styles.cards}>
                    {redFlags.length > 0 ? (
                        redFlags.map((r, i) => (
                            <div key={i} className={`${styles.card} ${styles.redFlagCard}`} style={{ animationDelay: `${i * 0.1}s` }}>
                                <span className={styles.cardIcon}>{r.icon}</span>
                                <div className={styles.cardContent}>
                                    <div className={styles.cardTitleRow}>
                                        <h4 className={styles.cardTitle}>{r.title}</h4>
                                        <span className={`${styles.severity} ${styles[`severity${r.severity}`]}`}>
                                            {r.severity}
                                        </span>
                                    </div>
                                    <p className={styles.cardDesc}>{r.description}</p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className={`${styles.emptyState} ${styles.emptyStateGood}`}>
                            <span>🎉</span>
                            <p>No red flags detected! Your profile looks clean.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

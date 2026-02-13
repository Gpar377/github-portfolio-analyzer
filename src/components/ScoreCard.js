'use client';

import { useEffect, useState } from 'react';
import styles from './ScoreCard.module.css';

const GRADE_COLORS = {
    'S': '#fbbf24',
    'A': '#10b981',
    'B': '#3b82f6',
    'C': '#f59e0b',
    'D': '#ef4444',
    'F': '#991b1b',
};

const GRADE_LABELS = {
    'S': 'Outstanding',
    'A': 'Excellent',
    'B': 'Good',
    'C': 'Needs Work',
    'D': 'Poor',
    'F': 'Critical',
};

export default function ScoreCard({ analysis }) {
    const [animatedScore, setAnimatedScore] = useState(0);
    const [showDetails, setShowDetails] = useState(false);

    const { overallScore, grade, dimensions } = analysis;
    const circumference = 2 * Math.PI * 70; // radius = 70
    const offset = circumference - (animatedScore / 100) * circumference;
    const gradeColor = GRADE_COLORS[grade] || '#6b6b80';

    useEffect(() => {
        // Animate score counting
        let frame;
        let start = 0;
        const duration = 1500;
        const startTime = Date.now();

        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            setAnimatedScore(Math.round(eased * overallScore));
            if (progress < 1) frame = requestAnimationFrame(animate);
        };

        frame = requestAnimationFrame(animate);
        setTimeout(() => setShowDetails(true), 800);

        return () => cancelAnimationFrame(frame);
    }, [overallScore]);

    const dimensionEntries = Object.entries(dimensions);

    return (
        <div className={styles.card}>
            <div className={styles.scoreSection}>
                <div className={styles.gaugeWrapper}>
                    <svg className={styles.gauge} viewBox="0 0 160 160">
                        {/* Background ring */}
                        <circle cx="80" cy="80" r="70" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                        {/* Score ring */}
                        <circle
                            cx="80" cy="80" r="70"
                            fill="none"
                            stroke={`url(#scoreGradient)`}
                            strokeWidth="8"
                            strokeLinecap="round"
                            strokeDasharray={circumference}
                            strokeDashoffset={offset}
                            className={styles.scoreRing}
                            transform="rotate(-90 80 80)"
                        />
                        {/* Gradient def */}
                        <defs>
                            <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#7c3aed" />
                                <stop offset="50%" stopColor="#06b6d4" />
                                <stop offset="100%" stopColor="#3b82f6" />
                            </linearGradient>
                        </defs>
                    </svg>

                    <div className={styles.scoreCenter}>
                        <div className={styles.scoreNumber}>{animatedScore}</div>
                        <div className={styles.scoreTotal}>/100</div>
                    </div>

                    {/* Grade badge */}
                    <div className={styles.gradeBadge} style={{ borderColor: gradeColor, color: gradeColor }}>
                        {grade}
                    </div>
                </div>

                <div className={styles.gradeInfo}>
                    <h3 className={styles.gradeTitle} style={{ color: gradeColor }}>
                        {GRADE_LABELS[grade]}
                    </h3>
                    <p className={styles.gradeDesc}>
                        {overallScore >= 70
                            ? "Your GitHub profile shows strong potential. Keep it up!"
                            : overallScore >= 50
                                ? "Good foundation, but there's room to stand out more."
                                : "Your profile needs attention to be recruiter-ready."}
                    </p>
                </div>
            </div>

            {/* Dimension Breakdown */}
            <div className={`${styles.dimensions} ${showDetails ? styles.dimensionsVisible : ''}`}>
                <h4 className={styles.dimensionsTitle}>Score Breakdown</h4>
                {dimensionEntries.map(([key, dim], i) => (
                    <div key={key} className={styles.dimension} style={{ animationDelay: `${i * 0.1}s` }}>
                        <div className={styles.dimHeader}>
                            <span className={styles.dimIcon}>{dim.icon}</span>
                            <span className={styles.dimLabel}>{dim.label}</span>
                            <span className={styles.dimWeight}>{dim.weight}</span>
                            <span className={styles.dimScore}>{dim.score}</span>
                        </div>
                        <div className={styles.dimBar}>
                            <div
                                className={styles.dimFill}
                                style={{
                                    width: showDetails ? `${dim.score}%` : '0%',
                                    background: dim.score >= 70 ? 'var(--gradient-success)' : dim.score >= 40 ? 'var(--gradient-primary)' : 'var(--gradient-danger)',
                                    transitionDelay: `${i * 0.1 + 0.3}s`
                                }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

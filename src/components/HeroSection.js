'use client';

import { useState } from 'react';
import styles from './HeroSection.module.css';

export default function HeroSection({ onAnalyze, isLoading }) {
    const [input, setInput] = useState('');
    const [error, setError] = useState('');

    const extractUsername = (value) => {
        const trimmed = value.trim();
        // Handle full URLs
        const urlMatch = trimmed.match(/github\.com\/([a-zA-Z0-9-]+)/);
        if (urlMatch) return urlMatch[1];
        // Handle @username
        if (trimmed.startsWith('@')) return trimmed.slice(1);
        // Handle plain username
        if (/^[a-zA-Z0-9-]+$/.test(trimmed)) return trimmed;
        return null;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        const username = extractUsername(input);
        if (!username) {
            setError('Please enter a valid GitHub username or profile URL');
            return;
        }
        onAnalyze(username);
    };

    return (
        <section className={styles.hero}>
            {/* Animated background orbs */}
            <div className={styles.orbContainer}>
                <div className={`${styles.orb} ${styles.orb1}`} />
                <div className={`${styles.orb} ${styles.orb2}`} />
                <div className={`${styles.orb} ${styles.orb3}`} />
                <div className={`${styles.orb} ${styles.orb4}`} />
            </div>

            {/* Grid pattern overlay */}
            <div className={styles.gridOverlay} />

            <div className={styles.content}>
                <div className={styles.badge}>
                    <span className={styles.badgeDot} />
                    <span>AI-Powered GitHub Analysis</span>
                </div>

                <h1 className={styles.title}>
                    <span className={styles.titleLine}>Turn Your GitHub</span>
                    <span className={`${styles.titleLine} ${styles.gradientLine}`}>
                        Into Recruiter-Ready Proof
                    </span>
                </h1>

                <p className={styles.subtitle}>
                    Get an objective portfolio score, discover what recruiters actually notice,
                    and receive actionable recommendations to make your projects stand out.
                </p>

                <form className={styles.inputGroup} onSubmit={handleSubmit}>
                    <div className={styles.inputWrapper}>
                        <svg className={styles.inputIcon} viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                        </svg>
                        <input
                            type="text"
                            className={styles.input}
                            placeholder="Enter GitHub username or profile URL..."
                            value={input}
                            onChange={(e) => { setInput(e.target.value); setError(''); }}
                            disabled={isLoading}
                            id="github-input"
                        />
                    </div>
                    <button
                        type="submit"
                        className={styles.analyzeBtn}
                        disabled={isLoading || !input.trim()}
                        id="analyze-button"
                    >
                        {isLoading ? (
                            <span className={styles.btnLoading}>
                                <span className={styles.spinner} />
                                Analyzing...
                            </span>
                        ) : (
                            <>
                                <span>Analyze Profile</span>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                                    <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </>
                        )}
                    </button>
                </form>

                {error && <p className={styles.error}>{error}</p>}

                <div className={styles.features}>
                    <div className={styles.feature}>
                        <span className={styles.featureIcon}>📊</span>
                        <span>6-Dimension Scoring</span>
                    </div>
                    <div className={styles.feature}>
                        <span className={styles.featureIcon}>🎯</span>
                        <span>Recruiter Perspective</span>
                    </div>
                    <div className={styles.feature}>
                        <span className={styles.featureIcon}>💡</span>
                        <span>Actionable Insights</span>
                    </div>
                </div>
            </div>
        </section>
    );
}

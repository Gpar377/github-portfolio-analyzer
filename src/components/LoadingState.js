'use client';

import styles from './LoadingState.module.css';
import { useState, useEffect } from 'react';

const ANALYSIS_STEPS = [
    { label: 'Connecting to GitHub', icon: '🔗', duration: 1500 },
    { label: 'Fetching repositories', icon: '📦', duration: 2000 },
    { label: 'Analyzing documentation', icon: '📝', duration: 2500 },
    { label: 'Evaluating code structure', icon: '🏗️', duration: 2000 },
    { label: 'Measuring activity patterns', icon: '📊', duration: 1500 },
    { label: 'Calculating portfolio score', icon: '🎯', duration: 2000 },
    { label: 'Generating insights', icon: '💡', duration: 1500 },
];

export default function LoadingState() {
    const [currentStep, setCurrentStep] = useState(0);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const stepInterval = setInterval(() => {
            setCurrentStep(prev => {
                if (prev < ANALYSIS_STEPS.length - 1) return prev + 1;
                return prev;
            });
        }, 2000);

        const progressInterval = setInterval(() => {
            setProgress(prev => {
                if (prev < 95) return prev + Math.random() * 3 + 0.5;
                return prev;
            });
        }, 200);

        return () => {
            clearInterval(stepInterval);
            clearInterval(progressInterval);
        };
    }, []);

    return (
        <div className={styles.container}>
            <div className={styles.content}>
                {/* Animated scanner ring */}
                <div className={styles.scannerWrapper}>
                    <div className={styles.scannerRing}>
                        <div className={styles.scannerOuter} />
                        <div className={styles.scannerInner} />
                        <div className={styles.scannerCore}>
                            <svg viewBox="0 0 24 24" fill="currentColor" width="32" height="32" className={styles.githubIcon}>
                                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                            </svg>
                        </div>
                    </div>
                </div>

                <h2 className={styles.title}>Analyzing Profile</h2>
                <p className={styles.subtitle}>Deep-scanning repositories and activity patterns...</p>

                {/* Progress bar */}
                <div className={styles.progressBar}>
                    <div className={styles.progressFill} style={{ width: `${Math.min(progress, 100)}%` }} />
                </div>
                <span className={styles.progressText}>{Math.round(Math.min(progress, 99))}%</span>

                {/* Steps */}
                <div className={styles.steps}>
                    {ANALYSIS_STEPS.map((step, i) => (
                        <div
                            key={i}
                            className={`${styles.step} ${i <= currentStep ? styles.stepActive : ''} ${i === currentStep ? styles.stepCurrent : ''}`}
                        >
                            <span className={styles.stepIcon}>{step.icon}</span>
                            <span className={styles.stepLabel}>{step.label}</span>
                            {i < currentStep && <span className={styles.stepCheck}>✓</span>}
                            {i === currentStep && <span className={styles.stepSpinner} />}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

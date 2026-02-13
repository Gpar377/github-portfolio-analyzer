'use client';

import { useState } from 'react';
import styles from './page.module.css';
import HeroSection from '@/components/HeroSection';
import LoadingState from '@/components/LoadingState';
import ProfileHeader from '@/components/ProfileHeader';
import ScoreCard from '@/components/ScoreCard';
import StrengthsRedFlags from '@/components/StrengthsRedFlags';
import Recommendations from '@/components/Recommendations';
import RepoCards from '@/components/RepoCards';
import ActivityHeatmap from '@/components/ActivityHeatmap';
import LanguageChart from '@/components/LanguageChart';

export default function Home() {
  const [phase, setPhase] = useState('input'); // input | loading | results | error
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [username, setUsername] = useState('');

  const handleAnalyze = async (user) => {
    setUsername(user);
    setPhase('loading');
    setError('');

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: user }),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || 'Failed to analyze profile');
      }

      setData(result);
      setPhase('results');
    } catch (err) {
      setError(err.message);
      setPhase('error');
    }
  };

  const handleReset = () => {
    setPhase('input');
    setData(null);
    setError('');
    setUsername('');
  };

  return (
    <main className={styles.main}>
      {/* ─── Input Phase ─── */}
      {phase === 'input' && (
        <HeroSection onAnalyze={handleAnalyze} isLoading={false} />
      )}

      {/* ─── Loading Phase ─── */}
      {phase === 'loading' && (
        <LoadingState />
      )}

      {/* ─── Error Phase ─── */}
      {phase === 'error' && (
        <div className={styles.errorContainer}>
          <div className={styles.errorContent}>
            <span className={styles.errorIcon}>😵</span>
            <h2 className={styles.errorTitle}>Analysis Failed</h2>
            <p className={styles.errorMessage}>{error}</p>
            <button onClick={handleReset} className={styles.retryBtn}>
              ← Try Another Profile
            </button>
          </div>
        </div>
      )}

      {/* ─── Results Phase ─── */}
      {phase === 'results' && data && (
        <>
          {/* Navigation bar */}
          <nav className={styles.nav}>
            <div className={styles.navContent}>
              <div className={styles.navLeft}>
                <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22" className={styles.navLogo}>
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                <span className={styles.navTitle}>GitProfile Analyzer</span>
              </div>
              <button onClick={handleReset} className={styles.navBtn}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                  <path d="M3 12a9 9 0 019-9 9.75 9.75 0 016.74 2.74L21 8" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M21 3v5h-5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M21 12a9 9 0 01-9 9 9.75 9.75 0 01-6.74-2.74L3 16" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M8 16H3v5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Analyze Another
              </button>
            </div>
          </nav>

          {/* Results content */}
          <div className={styles.results}>
            <div className={styles.resultsInner}>
              {/* Profile Header */}
              <section className={styles.section}>
                <ProfileHeader profile={data.profile} />
              </section>

              {/* Score + Strengths/Red Flags row */}
              <section className={styles.scoreRow}>
                <div className={styles.scoreCol}>
                  <ScoreCard analysis={data.analysis} />
                </div>
                <div className={styles.insightsCol}>
                  <StrengthsRedFlags
                    strengths={data.analysis.strengths}
                    redFlags={data.analysis.redFlags}
                  />
                </div>
              </section>

              {/* Recommendations */}
              <section className={styles.section}>
                <Recommendations recommendations={data.analysis.recommendations} />
              </section>

              {/* Activity + Languages row */}
              <section className={styles.chartRow}>
                <div className={styles.chartMain}>
                  <ActivityHeatmap heatmapData={data.heatmapData} />
                </div>
                <div className={styles.chartSide}>
                  <LanguageChart languageStats={data.languageStats} />
                </div>
              </section>

              {/* Repository Cards */}
              <section className={styles.section}>
                <RepoCards repos={data.repos} />
              </section>

              {/* Footer */}
              <footer className={styles.footer}>
                <div className={styles.footerContent}>
                  <p className={styles.footerText}>
                    <span className={styles.footerLogo}>GitProfile Analyzer</span> — Turn your GitHub into recruiter-ready proof
                  </p>
                  <p className={styles.footerSub}>
                    Built with ❤️ for developers who want to stand out • Powered by GitHub API
                  </p>
                </div>
              </footer>
            </div>
          </div>
        </>
      )}
    </main>
  );
}

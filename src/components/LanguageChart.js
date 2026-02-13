'use client';

import { useMemo } from 'react';
import styles from './LanguageChart.module.css';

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
    'Jupyter Notebook': '#F37626',
    R: '#198CE7',
    Vue: '#41b883',
    Svelte: '#ff3e00',
    C: '#555555',
    Scala: '#c22d40',
    Lua: '#000080',
    Haskell: '#5e5086',
    Elixir: '#6e4a7e',
    Clojure: '#db5855',
};

function formatBytes(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function LanguageChart({ languageStats }) {
    const { sortedLangs, total } = useMemo(() => {
        const entries = Object.entries(languageStats)
            .sort(([, a], [, b]) => b - a)
            .slice(0, 10);
        const totalBytes = entries.reduce((s, [, v]) => s + v, 0);
        return { sortedLangs: entries, total: totalBytes };
    }, [languageStats]);

    if (sortedLangs.length === 0) return null;

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h3 className={styles.title}>
                    <span className={styles.titleIcon}>🔤</span>
                    Language Distribution
                </h3>
            </div>

            {/* Progress bar showing all languages */}
            <div className={styles.progressBar}>
                {sortedLangs.map(([lang, bytes]) => (
                    <div
                        key={lang}
                        className={styles.progressSegment}
                        style={{
                            width: `${(bytes / total) * 100}%`,
                            background: LANG_COLORS[lang] || '#6b6b80',
                        }}
                        title={`${lang}: ${((bytes / total) * 100).toFixed(1)}%`}
                    />
                ))}
            </div>

            {/* Language list */}
            <div className={styles.list}>
                {sortedLangs.map(([lang, bytes], i) => {
                    const percentage = ((bytes / total) * 100).toFixed(1);
                    const color = LANG_COLORS[lang] || '#6b6b80';

                    return (
                        <div key={lang} className={styles.langItem} style={{ animationDelay: `${i * 0.05}s` }}>
                            <div className={styles.langInfo}>
                                <span className={styles.langDot} style={{ background: color }} />
                                <span className={styles.langName}>{lang}</span>
                            </div>
                            <div className={styles.langStats}>
                                <span className={styles.langPercent}>{percentage}%</span>
                                <span className={styles.langBytes}>{formatBytes(bytes)}</span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

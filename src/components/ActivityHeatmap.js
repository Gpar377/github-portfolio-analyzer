'use client';

import { useMemo } from 'react';
import styles from './ActivityHeatmap.module.css';

export default function ActivityHeatmap({ heatmapData }) {
    const { weeks, months, maxCount } = useMemo(() => {
        const today = new Date();
        const weeksData = [];
        let maxVal = 0;

        // Generate 26 weeks (6 months) of data
        for (let w = 25; w >= 0; w--) {
            const week = [];
            for (let d = 0; d < 7; d++) {
                const date = new Date(today);
                date.setDate(date.getDate() - (w * 7 + (6 - d)));
                const dateStr = date.toISOString().split('T')[0];
                const count = heatmapData[dateStr] || 0;
                if (count > maxVal) maxVal = count;
                week.push({ date: dateStr, count, day: d });
            }
            weeksData.push(week);
        }

        // Get month labels
        const monthLabels = [];
        let lastMonth = -1;
        weeksData.forEach((week, i) => {
            const d = new Date(week[0].date);
            const month = d.getMonth();
            if (month !== lastMonth) {
                monthLabels.push({ label: d.toLocaleString('default', { month: 'short' }), index: i });
                lastMonth = month;
            }
        });

        return { weeks: weeksData, months: monthLabels, maxCount: maxVal };
    }, [heatmapData]);

    const getColor = (count) => {
        if (count === 0) return 'rgba(255, 255, 255, 0.04)';
        const ratio = Math.min(count / Math.max(maxCount, 1), 1);
        if (ratio <= 0.25) return 'rgba(124, 58, 237, 0.25)';
        if (ratio <= 0.5) return 'rgba(124, 58, 237, 0.45)';
        if (ratio <= 0.75) return 'rgba(124, 58, 237, 0.65)';
        return 'rgba(124, 58, 237, 0.9)';
    };

    const totalContributions = Object.values(heatmapData).reduce((s, v) => s + v, 0);
    const daysLabels = ['', 'Mon', '', 'Wed', '', 'Fri', ''];

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h3 className={styles.title}>
                    <span className={styles.titleIcon}>📊</span>
                    Activity Pattern
                </h3>
                <span className={styles.total}>
                    {totalContributions} contributions in the last 6 months
                </span>
            </div>

            <div className={styles.heatmapWrapper}>
                <div className={styles.dayLabels}>
                    {daysLabels.map((d, i) => (
                        <span key={i} className={styles.dayLabel}>{d}</span>
                    ))}
                </div>

                <div className={styles.heatmapContent}>
                    <div className={styles.monthLabels}>
                        {months.map((m, i) => (
                            <span
                                key={i}
                                className={styles.monthLabel}
                                style={{ gridColumnStart: m.index + 1 }}
                            >
                                {m.label}
                            </span>
                        ))}
                    </div>

                    <div className={styles.grid}>
                        {weeks.map((week, wi) => (
                            <div key={wi} className={styles.weekCol}>
                                {week.map((day, di) => (
                                    <div
                                        key={di}
                                        className={styles.cell}
                                        style={{ background: getColor(day.count) }}
                                        title={`${day.date}: ${day.count} contribution${day.count !== 1 ? 's' : ''}`}
                                    />
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className={styles.legend}>
                <span className={styles.legendLabel}>Less</span>
                <div className={styles.legendCell} style={{ background: 'rgba(255,255,255,0.04)' }} />
                <div className={styles.legendCell} style={{ background: 'rgba(124, 58, 237, 0.25)' }} />
                <div className={styles.legendCell} style={{ background: 'rgba(124, 58, 237, 0.45)' }} />
                <div className={styles.legendCell} style={{ background: 'rgba(124, 58, 237, 0.65)' }} />
                <div className={styles.legendCell} style={{ background: 'rgba(124, 58, 237, 0.9)' }} />
                <span className={styles.legendLabel}>More</span>
            </div>
        </div>
    );
}

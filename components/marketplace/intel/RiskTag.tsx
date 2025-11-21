import React from 'react';

export default function RiskTag({ label, level = 'low' }: { label: string; level?: 'low' | 'medium' | 'high' }) {
    const styles = {
        low: 'bg-yellow-400/20 text-yellow-400 border-yellow-400/50',
        medium: 'bg-orange-500/20 text-orange-500 border-orange-500/50',
        high: 'bg-red-500/20 text-red-500 border-red-500/50',
    };
    return <span className={`px-3 py-1 text-[10px] font-bold rounded-lg border ${styles[level]}`}>{label}</span>
}
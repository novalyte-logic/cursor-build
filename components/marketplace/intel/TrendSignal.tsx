import React from 'react';

const ArrowUpIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
    </svg>
);

const ArrowDownIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
);

export default function TrendSignal({ trend = 'up', label }: { trend?: 'up' | 'down', label: string }) {
  const isUp = trend === 'up';
  const color = isUp ? 'text-green-400' : 'text-red-400';
  
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-4 flex items-center gap-3">
        <div className={color}>{isUp ? <ArrowUpIcon /> : <ArrowDownIcon />}</div>
        <span className={`text-sm font-semibold text-text-white`}>{label}</span>
    </div>
  );
}
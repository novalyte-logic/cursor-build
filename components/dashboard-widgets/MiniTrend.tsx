import React from 'react';

export interface MiniTrendProps {
  title: React.ReactNode;
  trend?: 'up' | 'down' | 'neutral';
}

const TrendIcon: React.FC<{ trend: 'up' | 'down' | 'neutral' }> = ({ trend }) => {
  if (trend === 'up') {
    return <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 19.5v-15m0 0l-6.75 6.75M12 4.5l6.75 6.75" /></svg>;
  }
  if (trend === 'down') {
    return <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m0 0l6.75-6.75M12 19.5l-6.75-6.75" /></svg>;
  }
  return <div className="w-2 h-2 rounded-full bg-text-secondary" />;
};

export const MiniTrend: React.FC<MiniTrendProps> = ({ title, trend = 'neutral' }) => {
  // Placeholder data for the "sparkline"
  const trendBars = [10, 30, 20, 50, 40, 70, 60];

  return (
    <div className="bg-obsidian-smoke rounded-xl shadow-[0_0_20px_rgba(0,0,0,0.15)] border border-cold-steel p-6">
      <div className="flex justify-between items-center mb-3">
        <h4 className="text-base font-medium text-text-secondary">{title}</h4>
        <TrendIcon trend={trend} />
      </div>
      <div className="flex items-end h-16 gap-px">
        {trendBars.map((height, index) => (
          <div
            key={index}
            className="w-full bg-electric-blue/50 rounded-t-sm"
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
    </div>
  );
};
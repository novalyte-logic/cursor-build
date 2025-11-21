import React from 'react';

export default function HeatmapBar() {
  return (
    <div className="my-4">
      <div className="flex justify-between items-center mb-1">
        <p className="text-text-secondary text-xs">Market Interest Heatmap</p>
        <div className="flex items-center gap-2 text-[10px] text-text-tertiary">
            <span>Low</span>
            <div className="w-16 h-2 bg-gradient-to-r from-deep-graphite to-electric-blue rounded-full"></div>
            <span>High</span>
        </div>
      </div>
      <div className="h-3 w-full bg-gradient-to-r from-deep-graphite via-electric-blue/70 to-electric-blue rounded-full border border-cold-steel/50"></div>
    </div>
  );
}
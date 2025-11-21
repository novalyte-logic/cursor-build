import React from 'react';

export default function AiConfidenceDrift({ value }: { value: number }) {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-5">
      <p className="text-white font-medium mb-4">Confidence Drift</p>

      <div className="w-full h-3 bg-[#1A1B20] rounded-full overflow-hidden mb-2">
        <div
          className="h-full bg-electric-blue"
          style={{ width: `${value}%` }}
        ></div>
      </div>

      <p className="text-text-secondary text-xs">Current Drift: {value}%</p>
    </div>
  );
}

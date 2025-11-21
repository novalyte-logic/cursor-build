import React from 'react';

export default function AiStabilityMeter({ value }: { value: number }) {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-6">
      <p className="text-white font-medium mb-4">System Stability</p>

      <div className="w-full h-4 bg-[#1A1B20] rounded-full overflow-hidden">
        <div
          className="h-full bg-electric-blue"
          style={{ width: `${value}%` }}
        ></div>
      </div>

      <p className="text-text-secondary text-xs mt-2">
        Stability Level: {value}%
      </p>
    </div>
  );
}

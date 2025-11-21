import React from 'react';

export default function AiImpactMeter({ value }: { value: number }) {
  return (
    <div className="bg-[#1A1B20] border border-cold-steel rounded-xl p-6 text-center">
      <p className="text-white text-sm">Impact Level</p>
      <p className="text-electric-blue text-3xl font-bold mt-2">{value}%</p>
    </div>
  );
}

import React from 'react';

export default function AiWeightChip({ weight }: { weight: number }) {
  return (
    <span className="px-3 py-1 text-xs rounded-full bg-[#1A1B20] border border-cold-steel text-electric-blue font-semibold">
      Weight: {weight}
    </span>
  );
}

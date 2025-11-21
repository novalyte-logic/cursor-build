import React from 'react';

export default function AiActionLikelihood({ value }: { value: number }) {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-6 text-center">
      <p className="text-white text-sm mb-2">Likelihood</p>
      <p className="text-electric-blue text-3xl font-bold">{value}%</p>
    </div>
  );
}

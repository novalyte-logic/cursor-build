import React from 'react';

export default function AiReliabilityScore({ score }: { score: number }) {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-6 text-center">
      <p className="text-white font-semibold mb-2">Reliability Score</p>
      <p className="text-electric-blue text-5xl font-bold">{score}<span className="text-3xl">%</span></p>
      <p className="text-text-secondary text-xs mt-2">
        Based on historical prediction consistency.
      </p>
    </div>
  );
}

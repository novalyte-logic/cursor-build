import React from 'react';

export default function AiEventMeta({ score, impact }: { score: string, impact: string }) {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-5">
      <p className="text-white text-sm font-semibold">
        AI Scoring Snapshot
      </p>
      <p className="text-electric-blue text-2xl font-bold mt-1">{score}</p>
      <p className="text-text-secondary text-xs mt-1">
        Impact Level: {impact}
      </p>
    </div>
  );
}

import React from 'react';

export default function AiRewardSignal({ score }: { score: number }) {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-6 text-center">
      <p className="text-white text-sm mb-2">Reward Signal</p>
      <p className="text-electric-blue text-xl font-bold">{score}</p>
    </div>
  );
}

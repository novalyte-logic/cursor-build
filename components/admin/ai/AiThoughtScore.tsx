import React from 'react';

export default function AiThoughtScore({ score }: { score: number }) {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-6 text-center">
      <p className="text-white text-sm font-medium mb-2">Thought Accuracy Score</p>
      <p className="text-electric-blue text-2xl font-bold">{score}%</p>
    </div>
  );
}

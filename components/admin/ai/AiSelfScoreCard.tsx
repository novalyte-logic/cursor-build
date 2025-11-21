import React from 'react';

export default function AiSelfScoreCard({ title, score }: { title: string; score: string | number; }) {
  return (
    <div className="bg-[#0F1014] border border-cold-steel p-5 rounded-xl">
      <p className="text-white font-semibold text-sm">{title}</p>
      <p className="text-electric-blue font-bold text-2xl mt-2">{score}</p>
    </div>
  );
}

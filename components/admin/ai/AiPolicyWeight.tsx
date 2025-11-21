import React from 'react';

export default function AiPolicyWeight({ weight }: { weight: number }) {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-5 text-center">
      <p className="text-white text-sm mb-2">Policy Weight</p>
      <p className="text-electric-blue text-2xl font-bold">{weight}</p>
    </div>
  );
}

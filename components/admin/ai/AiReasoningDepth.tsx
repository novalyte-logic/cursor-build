import React from 'react';

export default function AiReasoningDepth({ depth }: { depth: number }) {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-6 text-center">
      <p className="text-white text-sm">Reasoning Depth</p>
      <p className="text-electric-blue text-3xl font-bold">{depth}</p>
    </div>
  );
}

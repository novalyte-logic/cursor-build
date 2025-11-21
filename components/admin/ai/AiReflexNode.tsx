import React from 'react';

export default function AiReflexNode({ node }: { node: { label: string; description: string } }) {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-4 text-center">
      <p className="text-white font-semibold text-sm">{node.label}</p>
      <p className="text-text-secondary text-xs mt-1">{node.description}</p>
    </div>
  );
}
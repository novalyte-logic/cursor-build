import React from 'react';

export default function AiThoughtNode({ node }: { node: { label: string; detail: string; } }) {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-4">
      <p className="text-white text-sm font-semibold">{node.label}</p>
      <p className="text-text-secondary text-xs mt-1 leading-snug">
        {node.detail}
      </p>
    </div>
  );
}

import React from 'react';
import AiWeightChip from "./AiWeightChip";

export default function AiReasonNode({ node }: { node: { label: string; description: string; weight: number; } }) {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-4">
      <p className="text-white font-semibold">{node.label}</p>
      <p className="text-text-secondary text-xs mt-1">{node.description}</p>

      <div className="mt-3">
        <AiWeightChip weight={node.weight} />
      </div>
    </div>
  );
}

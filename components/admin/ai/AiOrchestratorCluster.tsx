import React from 'react';
import AiOrchestratorNode from "./AiOrchestratorNode";

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiOrchestratorClusterProps {
  title: string;
  items: string[];
}

export default function AiOrchestratorCluster({ title, items }: AiOrchestratorClusterProps) {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-5 space-y-3">
      <p className="text-white text-sm font-semibold">{title}</p>
      {items.map((n, i) => (
        <AiOrchestratorNode key={i} label={n} />
      ))}
    </div>
  );
}

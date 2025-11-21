import React from 'react';

// FIX: Extracted inline prop type to a dedicated interface to resolve key-related type errors.
interface AiSignalNodeProps {
  node: { label: string; type?: 'input' | 'transform' | 'output'; strength?: number; };
}

// FIX: Updated component to handle different node structures by accepting a more generic `node` prop with optional `type` and `strength`, enabling its use in multiple AI admin pages.
export default function AiSignalNode({ node }: AiSignalNodeProps) {
  const typeColors: Record<string, string> = {
    input: "border-electric-blue",
    transform: "border-purple-400",
    output: "border-green-400",
  };

  const borderClass = node.type ? typeColors[node.type] : "border-cold-steel";

  return (
    <div className={`bg-[#0F1014] border ${borderClass} rounded-xl p-4`}>
      <p className="text-white text-sm font-semibold">{node.label}</p>
      {node.strength !== undefined && (
        <p className="text-electric-blue text-xs mt-1">Strength: {node.strength}%</p>
      )}
    </div>
  );
}

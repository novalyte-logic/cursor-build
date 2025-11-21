import React from 'react';

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiMemoryTileProps {
  memory: { label: string, type: string, weight: number };
}

const AiMemoryTile: React.FC<AiMemoryTileProps> = ({ memory }) => {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-4 hover:bg-[#111217] transition cursor-pointer">
      <p className="text-white text-sm font-semibold">{memory.label}</p>
      <p className="text-text-secondary text-xs mt-1">{memory.type}</p>
      <p className="text-electric-blue text-xs mt-2">Weight: {memory.weight}</p>
    </div>
  );
}

export default AiMemoryTile;

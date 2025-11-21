import React from 'react';
import AiMemoryTile from "./AiMemoryTile";

// FIX: Extracted inline prop type to a dedicated interface to resolve key-related type errors.
interface AiMemoryClusterProps {
  cluster: { name: string; items: { label: string; type: string; weight: number }[] };
}

// FIX: Updated the cluster prop type to expect 'weight' instead of 'duration' for its items, to match the data structure required by AiMemoryTile.
export default function AiMemoryCluster({ cluster }: AiMemoryClusterProps) {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-6">
      <p className="text-white font-medium mb-4">{cluster.name}</p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {cluster.items.map((i, idx) => (
          // FIX: Corrected prop name from 'item' to 'memory' to match what AiMemoryTile expects.
          <AiMemoryTile key={idx} memory={i} />
        ))}
      </div>
    </div>
  );
}

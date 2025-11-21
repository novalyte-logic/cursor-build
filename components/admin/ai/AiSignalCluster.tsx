import React from 'react';

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiSignalClusterProps {
  cluster: { name: string; description: string; values: number[] };
}

const AiSignalCluster: React.FC<AiSignalClusterProps> = ({ cluster }) => {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-5">
      <p className="text-white font-semibold">{cluster.name}</p>
      <p className="text-text-secondary text-xs mt-2">{cluster.description}</p>

      <div className="grid grid-cols-4 gap-1 mt-4">
        {cluster.values.map((v, i) => (
          <div
            key={i}
            className="w-4 h-4 rounded-sm"
            style={{
              backgroundColor: `rgba(79, 195, 247, ${v / 100})`,
            }}
          ></div>
        ))}
      </div>
    </div>
  );
}

export default AiSignalCluster;

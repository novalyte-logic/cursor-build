import React from 'react';

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiMemoryClusterCardProps {
  cluster: { name: string, description: string, items: string[] };
}

const AiMemoryClusterCard: React.FC<AiMemoryClusterCardProps> = ({ cluster }) => {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-6">
      <p className="text-white font-semibold">{cluster.name}</p>
      <p className="text-text-secondary text-xs mt-1">{cluster.description}</p>

      <div className="mt-4 space-y-1">
        {cluster.items.map((i, idx) => (
          <p key={idx} className="text-electric-blue text-xs">
            • {i}
          </p>
        ))}
      </div>
    </div>
  );
}

export default AiMemoryClusterCard;

import React from 'react';

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiModuleCardProps {
  module: { label: string; description: string; };
}

const AiModuleCard: React.FC<AiModuleCardProps> = ({ module }) => {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-5">
      <p className="text-white font-semibold">{module.label}</p>
      <p className="text-text-secondary text-xs mt-1">{module.description}</p>
    </div>
  );
}

export default AiModuleCard;

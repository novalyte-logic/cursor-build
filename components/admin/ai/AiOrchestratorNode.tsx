import React from 'react';

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiOrchestratorNodeProps {
  label: string;
}

const AiOrchestratorNode: React.FC<AiOrchestratorNodeProps> = ({ label }) => {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl px-4 py-2 text-white text-xs font-semibold">
      {label}
    </div>
  );
}

export default AiOrchestratorNode;

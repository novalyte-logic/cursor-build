import React from 'react';

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiReasonBranchProps {
  branch: { label: string; analysis: string; };
}

const AiReasonBranch: React.FC<AiReasonBranchProps> = ({ branch }) => {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-5">
      <p className="text-white text-sm font-semibold">{branch.label}</p>
      <p className="text-text-secondary text-xs mt-2">{branch.analysis}</p>
    </div>
  );
}

export default AiReasonBranch;

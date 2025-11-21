import React from 'react';

interface AiCognitionBranchProps {
  branch: { title: string; reason: string };
}

export default function AiCognitionBranch({ branch }: AiCognitionBranchProps) {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-4">
      <p className="text-white text-sm font-medium">{branch.title}</p>
      <p className="text-text-secondary text-xs mt-2">{branch.reason}</p>
    </div>
  );
}

import React from 'react';

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiReasonBlockProps {
  reason: { headline: string; detail: string };
}

const AiReasonBlock: React.FC<AiReasonBlockProps> = ({ reason }) => {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-4">
      <p className="text-white text-sm font-medium">{reason.headline}</p>
      <p className="text-text-secondary text-xs mt-1">{reason.detail}</p>
    </div>
  );
}

export default AiReasonBlock;

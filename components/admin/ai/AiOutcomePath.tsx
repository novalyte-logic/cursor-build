import React from 'react';

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiOutcomePathProps {
  path: { label: string; detail: string; };
}

const AiOutcomePath: React.FC<AiOutcomePathProps> = ({ path }) => {
  return (
    <div className="bg-[#1A1B20] border border-cold-steel rounded-xl p-5">
      <p className="text-white text-sm font-semibold">{path.label}</p>
      <p className="text-text-secondary text-xs mt-2">{path.detail}</p>
    </div>
  );
}

export default AiOutcomePath;

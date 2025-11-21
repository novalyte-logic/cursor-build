import React from 'react';

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiSignalTagProps {
  label: string;
}

const AiSignalTag: React.FC<AiSignalTagProps> = ({ label }) => {
  return (
    <span className="px-3 py-1 text-xs rounded-lg bg-[#1A1B20] border border-cold-steel text-white">
      {label}
    </span>
  );
}

export default AiSignalTag;

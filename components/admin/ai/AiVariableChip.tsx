import React from 'react';

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiVariableChipProps {
  label: string;
}

const AiVariableChip: React.FC<AiVariableChipProps> = ({ label }) => {
  return (
    <span className="px-2 py-1 text-xs bg-electric-blue text-black rounded-md font-semibold">
      {label}
    </span>
  );
}

export default AiVariableChip;

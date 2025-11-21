import React from 'react';

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiTriggerTagProps {
  label: string;
}

const AiTriggerTag: React.FC<AiTriggerTagProps> = ({ label }) => {
  return (
    <span className="px-2 py-1 text-xs rounded-md bg-electric-blue text-black font-semibold">
      {label}
    </span>
  );
}

export default AiTriggerTag;

import React from 'react';

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiSubsystemPillProps {
  name: string;
}

const AiSubsystemPill: React.FC<AiSubsystemPillProps> = ({ name }) => {
  return (
    <span className="px-3 py-1 text-xs bg-[#1A1B20] border border-cold-steel rounded-lg text-white">
      {name}
    </span>
  );
}

export default AiSubsystemPill;

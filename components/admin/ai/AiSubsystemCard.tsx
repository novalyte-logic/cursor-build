import React from 'react';

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiSubsystemCardProps {
  name: string;
  status: string;
}

const AiSubsystemCard: React.FC<AiSubsystemCardProps> = ({ name, status }) => {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-4">
      <p className="text-white font-semibold text-sm">{name}</p>
      <p className="text-text-secondary text-xs mt-1">{status}</p>
    </div>
  );
}

export default AiSubsystemCard;

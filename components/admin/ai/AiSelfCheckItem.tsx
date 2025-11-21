import React from 'react';

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiSelfCheckItemProps {
  label: string;
  status: string;
}

const AiSelfCheckItem: React.FC<AiSelfCheckItemProps> = ({ label, status }) => {
  return (
    <p className="text-xs text-white">
      • {label}: <span className="text-electric-blue">{status}</span>
    </p>
  );
}

export default AiSelfCheckItem;

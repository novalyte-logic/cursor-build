import React from 'react';

export default function AiSignalWeb() {
  return (
    <svg width="200" height="200" className="opacity-40">
      <line x1="10" y1="10" x2="190" y2="10" stroke="#3b82f6" strokeWidth="1" />
      <line x1="190" y1="10" x2="190" y2="190" stroke="#3b82f6" strokeWidth="1" />
      <line x1="190" y1="190" x2="10" y2="190" stroke="#3b82f6" strokeWidth="1" />
      <line x1="10" y1="190" x2="10" y2="10" stroke="#3b82f6" strokeWidth="1" />
    </svg>
  );
}

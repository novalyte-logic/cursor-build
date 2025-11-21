import React from 'react';

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiSignalHeatBoxProps {
  value: number;
}

const AiSignalHeatBox: React.FC<AiSignalHeatBoxProps> = ({ value }) => {
  return (
    <div
      className="w-6 h-6 rounded-md"
      style={{
        backgroundColor: `rgba(0,128,255, ${value / 100})`,
        border: "1px solid rgba(255,255,255,0.08)"
      }}
    ></div>
  );
}

export default AiSignalHeatBox;

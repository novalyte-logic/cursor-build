import React from 'react';

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiOutcomePredictionProps {
  outcome: { label: string; detail: string };
}

const AiOutcomePrediction: React.FC<AiOutcomePredictionProps> = ({ outcome }) => {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-5">
      <p className="text-white font-medium">{outcome.label}</p>
      <p className="text-text-secondary text-xs mt-2">{outcome.detail}</p>
    </div>
  );
}

export default AiOutcomePrediction;

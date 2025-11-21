import React from 'react';

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiPredictionCardProps {
  prediction: { label: string; horizon: string; detail: string; };
}

const AiPredictionCard: React.FC<AiPredictionCardProps> = ({ prediction }) => {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-5">
      <p className="text-green-400 font-semibold text-lg">{prediction.label}</p>
      <p className="text-text-secondary text-xs mt-1">{prediction.horizon}</p>
      <p className="text-white text-sm mt-3">{prediction.detail}</p>
    </div>
  );
}

export default AiPredictionCard;

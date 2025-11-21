import React from 'react';

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiPolarityCardProps {
  polarity: { label: string; score: number; desc: string; };
}

const AiPolarityCard: React.FC<AiPolarityCardProps> = ({ polarity }) => {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-5">
      <p className="text-white font-medium">{polarity.label}</p>
      <p className="text-electric-blue text-xl font-bold mt-2">{polarity.score}</p>
      <p className="text-text-secondary text-xs mt-1">{polarity.desc}</p>
    </div>
  );
}

export default AiPolarityCard;

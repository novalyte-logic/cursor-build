import React from 'react';

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiConditionCardProps {
  condition: { name: string; desc: string; confidence: number };
}

const AiConditionCard: React.FC<AiConditionCardProps> = ({ condition }) => {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-5">
      <p className="text-white font-semibold">{condition.name}</p>
      <p className="text-text-secondary text-xs mt-1">{condition.desc}</p>

      <p className="text-electric-blue text-xs mt-3">
        Confidence: {condition.confidence}%
      </p>
    </div>
  );
}

export default AiConditionCard;

import React from 'react';

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiDecisionCardProps {
  decision: any;
  onSelect: (decision: any) => void;
}

const AiDecisionCard: React.FC<AiDecisionCardProps> = ({ decision, onSelect }) => {
  return (
    <div
      className="bg-[#0F1014] border border-cold-steel rounded-xl p-5 cursor-pointer hover:bg-[#111217] transition"
      onClick={() => onSelect(decision)}
    >
      <p className="text-white font-semibold">{decision.title}</p>
      <p className="text-text-secondary text-xs mt-1">{decision.timestamp}</p>
    </div>
  );
}

export default AiDecisionCard;

import React from 'react';

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiInsightCardProps {
  insight: { title: string; timestamp: string; description: string; };
}

const AiInsightCard: React.FC<AiInsightCardProps> = ({ insight }) => {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-5">
      <p className="text-electric-blue font-semibold text-lg">{insight.title}</p>
      <p className="text-text-secondary text-xs mt-1">{insight.timestamp}</p>
      <p className="text-white text-sm mt-3">{insight.description}</p>
    </div>
  );
}

export default AiInsightCard;

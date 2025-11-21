import React from 'react';

interface AiAutoInsightCardProps {
  insight: string;
}

const AiAutoInsightCard: React.FC<AiAutoInsightCardProps> = ({ insight }) => {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-6">
      <p className="text-white text-sm font-semibold">New AI Insight</p>
      <p className="text-text-secondary text-xs mt-2">{insight}</p>
    </div>
  );
}

export default AiAutoInsightCard;

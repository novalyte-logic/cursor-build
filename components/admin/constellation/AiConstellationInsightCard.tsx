import React from 'react';

interface AiConstellationInsightCardProps {
  title: string;
  insight: string;
}

const AiConstellationInsightCard: React.FC<AiConstellationInsightCardProps> = ({ title, insight }) => {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-6">
      <p className="text-white text-sm font-semibold">{title}</p>
      <p className="text-text-secondary text-xs mt-2">{insight}</p>
    </div>
  );
}

export default AiConstellationInsightCard;
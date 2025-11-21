import React from 'react';

interface AiTimeCycleCardProps {
  title: string;
  description: string;
}

const AiTimeCycleCard: React.FC<AiTimeCycleCardProps> = ({ title, description }) => {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-6">
      <p className="text-white text-sm font-semibold">{title}</p>
      <p className="text-text-secondary text-xs mt-2">{description}</p>
    </div>
  );
};

export default AiTimeCycleCard;

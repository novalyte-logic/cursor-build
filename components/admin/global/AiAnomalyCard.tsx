import React from 'react';

interface AiAnomalyCardProps {
  title: string;
  detail: string;
}

const AiAnomalyCard: React.FC<AiAnomalyCardProps> = ({ title, detail }) => {
  return (
    <div className="bg-[#0F1014] border border-cold-steel p-6 rounded-xl mb-4">
      <p className="text-white text-sm font-semibold">{title}</p>
      <p className="text-text-secondary text-xs mt-2">{detail}</p>
    </div>
  );
};

export default AiAnomalyCard;

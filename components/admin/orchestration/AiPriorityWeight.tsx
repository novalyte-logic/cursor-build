import React from 'react';

interface AiPriorityWeightProps {
  label: string;
  weight: string;
}

const AiPriorityWeight: React.FC<AiPriorityWeightProps> = ({ label, weight }) => {
  return (
    <div className="flex justify-between text-xs text-text-secondary border-b border-cold-steel py-2">
      <span>{label}</span>
      <span className="text-electric-blue font-semibold">{weight}</span>
    </div>
  );
};

export default AiPriorityWeight;
import React from 'react';

interface AiGrowthVelocityBarProps {
  velocity: string;
}

const AiGrowthVelocityBar: React.FC<AiGrowthVelocityBarProps> = ({ velocity }) => {
  return (
    <div className="bg-[#0D0E11] border border-cold-steel rounded-xl p-4">
      <p className="text-text-secondary text-xs">Growth Velocity</p>
      <p className="text-electric-blue text-lg font-bold mt-2">{velocity}</p>
    </div>
  );
};

export default AiGrowthVelocityBar;

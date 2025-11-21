import React from 'react';

interface AiForgeEmberProps {
  index?: number;
}

const AiForgeEmber: React.FC<AiForgeEmberProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute w-2 h-2 rounded-full bg-electric-blue/50 blur-sm
      animate-[emberRise_5s_linear_infinite]"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDelay: `${index * 0.12}s`
      }}
    />
  );
}

export default AiForgeEmber;
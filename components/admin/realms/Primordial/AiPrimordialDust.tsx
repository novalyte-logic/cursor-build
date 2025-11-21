import React from 'react';

interface AiPrimordialDustProps {
  index?: number;
}

const AiPrimordialDust: React.FC<AiPrimordialDustProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute w-1 h-1 rounded-full bg-electric-blue/30 blur-sm
                 animate-[dustDrift_9s_linear_infinite]"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDelay: `${index * 0.1}s`
      }}
    />
  );
}

export default AiPrimordialDust;

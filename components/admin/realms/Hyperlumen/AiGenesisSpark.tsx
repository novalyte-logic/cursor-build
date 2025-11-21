import React from 'react';

interface AiGenesisSparkProps {
    index?: number;
}

const AiGenesisSpark: React.FC<AiGenesisSparkProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute w-1 h-1 rounded-full bg-electric-blue/70 blur-[1px]
                 animate-[sparkRise_4.4s_linear_infinite]"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDelay: `${index * 0.07}s`
      }}
    />
  );
}

export default AiGenesisSpark;
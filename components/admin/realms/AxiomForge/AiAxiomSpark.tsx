import React from 'react';

interface AiAxiomSparkProps {
    index?: number;
}

const AiAxiomSpark: React.FC<AiAxiomSparkProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute w-1 h-1 bg-electric-blue/60
      animate-[sparkRise_4s_linear_infinite]"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${80 + Math.random() * 20}%`,
        animationDelay: `${index * 0.05}s`
      }}
    />
  );
}

export default AiAxiomSpark;
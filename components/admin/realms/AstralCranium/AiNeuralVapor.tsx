import React from 'react';

interface AiNeuralVaporProps {
    index?: number;
}

const AiNeuralVapor: React.FC<AiNeuralVaporProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute w-40 h-2 bg-electric-blue/10 blur-2xl 
                 animate-[vaporDrift_10s_linear_infinite]"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDelay: `${index * 0.4}s`,
      }}
    />
  );
}

export default AiNeuralVapor;
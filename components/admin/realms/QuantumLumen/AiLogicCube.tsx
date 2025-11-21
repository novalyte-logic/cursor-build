import React from 'react';

interface AiLogicCubeProps {
  index?: number;
}

const AiLogicCube: React.FC<AiLogicCubeProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute w-4 h-4 bg-electric-blue/60 blur-[1px] animate-[cubeDrift_5s_linear_infinite]"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDelay: `${index * 0.1}s`
      }}
    />
  );
}

export default AiLogicCube;

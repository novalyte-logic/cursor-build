import React from 'react';

interface AiLogicShardProps {
  index?: number;
}

const AiLogicShard: React.FC<AiLogicShardProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute w-2 h-2 rounded-sm bg-electric-blue/50 blur-sm
      animate-[logicFloat_5.2s_linear_infinite]"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDelay: `${index * 0.11}s`
      }}
    />
  );
}

export default AiLogicShard;

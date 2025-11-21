import React from 'react';

interface AiLogicShardProps {
  index?: number;
}

const AiLogicShard: React.FC<AiLogicShardProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute w-2 h-2 rounded-full bg-electric-blue/60 blur-sm
                 animate-[logicBlink_3s_linear_infinite]"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDelay: `${index * 0.15}s`
      }}
    />
  );
}

export default AiLogicShard;
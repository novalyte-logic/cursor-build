import React from 'react';

interface AiThoughtShardProps {
    index?: number;
}

const AiThoughtShard: React.FC<AiThoughtShardProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute w-3 h-8 rounded-full bg-electric-blue/60 blur-sm animate-[forgeShard_4s_linear_infinite]"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDelay: `${index * 0.1}s`
      }}
    />
  );
}

export default AiThoughtShard;

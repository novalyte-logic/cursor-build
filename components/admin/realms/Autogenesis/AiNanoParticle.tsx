import React from 'react';

interface AiNanoParticleProps {
  index?: number;
}

const AiNanoParticle: React.FC<AiNanoParticleProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute w-1 h-1 rounded-full bg-electric-blue/70 blur-sm
      animate-[nanoRise_6s_linear_infinite]"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDelay: `${index * 0.08}s`,
      }}
    />
  );
}

export default AiNanoParticle;
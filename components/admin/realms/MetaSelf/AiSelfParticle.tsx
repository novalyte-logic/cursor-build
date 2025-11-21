import React from 'react';

// FIX: Converted component to React.FC to correctly handle the `key` prop.
interface AiSelfParticleProps {
  index?: number;
}

const AiSelfParticle: React.FC<AiSelfParticleProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute w-1 h-1 bg-electric-blue/70 blur-sm
                 animate-[particleDrift_5s_linear_infinite]"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDelay: `${index * 0.08}s`
      }}
    />
  );
}

export default AiSelfParticle;
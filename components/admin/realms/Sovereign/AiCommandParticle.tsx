import React from 'react';

interface AiCommandParticleProps {
  index?: number;
}

const AiCommandParticle: React.FC<AiCommandParticleProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute w-1 h-1 rounded-full bg-electric-blue/50 blur-sm
                 animate-[particleDrift_6s_linear_infinite]"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDelay: `${index * 0.09}s`,
      }}
    />
  );
}

export default AiCommandParticle;
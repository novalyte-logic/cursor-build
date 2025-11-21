import React from 'react';

interface AiSynapticMonolithProps {
  index?: number;
}

const AiSynapticMonolith: React.FC<AiSynapticMonolithProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute bg-electric-blue/10 blur-sm border border-electric-blue/20
                 animate-[monolithPulse_10s_ease_infinite]"
      style={{
        width: "40px",
        height: "240px",
        left: `${20 + index * 20}%`,
        top: "35%",
        animationDelay: `${index * 1.5}s`
      }}
    />
  );
}

export default AiSynapticMonolith;

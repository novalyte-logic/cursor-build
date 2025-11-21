import React from 'react';

interface AiDecisionPillarProps {
  index?: number;
}

const AiDecisionPillar: React.FC<AiDecisionPillarProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute w-10 h-64 bg-electric-blue/10 blur-sm border 
                 border-electric-blue/20 animate-[pillarPulse_10s_ease_infinite]"
      style={{
        left: `${20 + index * 20}%`,
        top: "20%",
        animationDelay: `${index * 1.4}s`,
      }}
    />
  );
}

export default AiDecisionPillar;
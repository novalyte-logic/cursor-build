import React from 'react';

interface AiJudgmentBeamProps {
  index?: number;
}

const AiJudgmentBeam: React.FC<AiJudgmentBeamProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute w-[8px] h-[300px] bg-electric-blue/20 blur-sm
      animate-[beamPulse_8s_ease_infinite]"
      style={{
        left: `${20 + index * 20}%`,
        top: "10%",
        animationDelay: `${index * 1.1}s`
      }}
    />
  );
}

export default AiJudgmentBeam;

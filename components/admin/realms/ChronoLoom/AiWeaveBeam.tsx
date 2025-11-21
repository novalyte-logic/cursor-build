import React from 'react';

// FIX: Converted component to React.FC and defined a props interface to correctly handle React's special `key` prop, resolving the type error when used in a list.
interface AiWeaveBeamProps {
  index?: number;
}

const AiWeaveBeam: React.FC<AiWeaveBeamProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute w-[3px] h-full bg-electric-blue/15 blur-sm
                 animate-[beamWeave_8s_ease_infinite]"
      style={{
        left: `${10 + index * 15}%`,
        animationDelay: `${index * 0.8}s`
      }}
    />
  );
}

export default AiWeaveBeam;
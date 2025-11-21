import React from 'react';

// FIX: Converted component to React.FC to correctly handle the `key` prop.
interface AiIntrospectionBeamProps {
  index?: number;
}

const AiIntrospectionBeam: React.FC<AiIntrospectionBeamProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute w-[4px] h-full bg-electric-blue/20 blur-sm
                 animate-[beamScan_7s_ease_infinite]"
      style={{
        left: `${10 + index * 18}%`,
        animationDelay: `${index * 0.7}s`
      }}
    />
  );
}

export default AiIntrospectionBeam;
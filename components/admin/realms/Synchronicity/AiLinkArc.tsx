import React from 'react';

// FIX: Converted component to React.FC and defined a props interface to correctly handle React's special `key` prop, resolving the type error when used in a list.
interface AiLinkArcProps {
  index?: number;
}

const AiLinkArc: React.FC<AiLinkArcProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute w-32 h-32 rounded-full border border-electric-blue/40
                 animate-[arcOrbit_11s_linear_infinite]"
      style={{
        left: `${50 + Math.sin(index * 0.8) * 42}%`,
        top: `${50 + Math.cos(index * 0.8) * 42}%`,
        animationDelay: `${index * 0.5}s`
      }}
    />
  );
}

export default AiLinkArc;

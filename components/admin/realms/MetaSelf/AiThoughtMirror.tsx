import React from 'react';

// FIX: Converted component to React.FC to correctly handle the `key` prop.
interface AiThoughtMirrorProps {
  index?: number;
}

const AiThoughtMirror: React.FC<AiThoughtMirrorProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute w-10 h-10 rounded-full
                 border border-electric-blue/40 backdrop-blur-sm
                 animate-[mirrorOrbit_9s_linear_infinite]"
      style={{
        left: `${50 + Math.sin(index * 0.7) * 38}%`,
        top: `${50 + Math.cos(index * 0.7) * 38}%`,
        animationDelay: `${index * 0.4}s`
      }}
    />
  );
}

export default AiThoughtMirror;
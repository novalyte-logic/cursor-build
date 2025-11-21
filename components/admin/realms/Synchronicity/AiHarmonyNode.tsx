import React from 'react';

// FIX: Converted component to React.FC and defined a props interface to correctly handle React's special `key` prop, resolving the type error when used in a list.
interface AiHarmonyNodeProps {
  index?: number;
}

const AiHarmonyNode: React.FC<AiHarmonyNodeProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute w-3 h-3 rounded-full bg-electric-blue
                 animate-[nodeGlow_4s_ease-in-out_infinite]"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDelay: `${index * 0.3}s`
      }}
    />
  );
}

export default AiHarmonyNode;

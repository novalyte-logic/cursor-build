import React from 'react';

// FIX: Converted component to a const typed with React.FC to correctly handle React's special props like 'key', resolving type errors when used in a list.
interface AiGalaxyProps {
  index?: number;
}

const AiGalaxy: React.FC<AiGalaxyProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute w-32 h-32 rounded-full border border-electric-blue/40
                 animate-[galaxyOrbit_18s_linear_infinite]"
      style={{
        left: `${50 + Math.sin(index * 1.2) * 45}%`,
        top: `${50 + Math.cos(index * 1.2) * 45}%`,
        animationDelay: `${index * 0.6}s`
      }}
    />
  );
}

export default AiGalaxy;
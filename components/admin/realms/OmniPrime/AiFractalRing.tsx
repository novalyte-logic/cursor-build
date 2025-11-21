import React from 'react';

// FIX: Converted component to a const typed with React.FC to correctly handle React's special props like 'key', resolving type errors when used in a list.
interface AiFractalRingProps {
  index?: number;
}

const AiFractalRing: React.FC<AiFractalRingProps> = ({ index = 0 }) => {
  const size = 200 + index * 90;
  return (
    <div
      className="absolute left-1/2 top-1/2 rounded-full border border-electric-blue/30
                 animate-[fractalSpin_20s_linear_infinite]"
      style={{
        width: size,
        height: size,
        marginLeft: -size / 2,
        marginTop: -size / 2,
        animationDelay: `${index * 0.4}s`
      }}
    />
  );
}

export default AiFractalRing;
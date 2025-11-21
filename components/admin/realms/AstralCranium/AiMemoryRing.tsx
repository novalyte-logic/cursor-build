import React from 'react';

interface AiMemoryRingProps {
    size?: number;
    delay?: number;
}

const AiMemoryRing: React.FC<AiMemoryRingProps> = ({ size = 400, delay = 0 }) => {
  return (
    <div
      className="absolute left-1/2 top-1/2 rounded-full border border-electric-blue/20 
                 animate-[memorySpin_12s_linear_infinite]"
      style={{
        width: size,
        height: size,
        marginLeft: -size / 2,
        marginTop: -size / 2,
        animationDelay: `${delay}s`,
      }}
    />
  );
}

export default AiMemoryRing;
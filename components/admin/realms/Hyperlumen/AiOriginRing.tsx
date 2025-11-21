import React from 'react';

interface AiOriginRingProps {
    size?: number;
    delay?: number;
}

const AiOriginRing: React.FC<AiOriginRingProps> = ({ size = 400, delay = 0 }) => {
  return (
    <div
      className="absolute left-1/2 top-1/2 rounded-full border border-electric-blue/20
                 animate-[originSpin_14s_linear_infinite]"
      style={{
        width: size,
        height: size,
        marginLeft: -size / 2,
        marginTop: -size / 2,
        animationDelay: `${delay}s`
      }}
    />
  );
}

export default AiOriginRing;
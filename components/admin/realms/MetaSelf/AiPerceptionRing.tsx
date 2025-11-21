import React from 'react';

// FIX: Converted component to React.FC to correctly handle the `key` prop.
interface AiPerceptionRingProps {
  size?: number;
  delay?: number;
}

const AiPerceptionRing: React.FC<AiPerceptionRingProps> = ({ size = 400, delay = 0 }) => {
  return (
    <div
      className="absolute left-1/2 top-1/2 rounded-full border border-electric-blue/30
                 animate-[ringSpin_13s_linear_infinite]"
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

export default AiPerceptionRing;
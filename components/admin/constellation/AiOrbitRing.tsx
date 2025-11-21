import React from 'react';

interface AiOrbitRingProps {
  radius: number;
}

const AiOrbitRing: React.FC<AiOrbitRingProps> = ({ radius }) => {
  return (
    <div
      className="border border-cold-steel/30 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      style={{
        width: radius,
        height: radius
      }}
    ></div>
  );
}

export default AiOrbitRing;
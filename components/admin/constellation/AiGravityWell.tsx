import React from 'react';

interface AiGravityWellProps {
  intensity: number;
}

const AiGravityWell: React.FC<AiGravityWellProps> = ({ intensity }) => {
  return (
    <div
      className="rounded-full bg-electric-blue/20 blur-xl"
      style={{
        width: intensity,
        height: intensity
      }}
    ></div>
  );
}

export default AiGravityWell;
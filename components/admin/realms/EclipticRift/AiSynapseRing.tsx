import React from 'react';

interface AiSynapseRingProps {
  side?: "left" | "right";
}

const AiSynapseRing: React.FC<AiSynapseRingProps> = ({ side = "left" }) => {
  const offset = side === "left" ? "-40%" : "40%";

  return (
    <div
      className="absolute top-1/2 -translate-y-1/2 rounded-full border border-electric-blue/20 animate-[ringSpin_9s_linear_infinite]"
      style={{
        width: "500px",
        height: "500px",
        left: `calc(50% + ${offset})`,
      }}
    />
  );
}
export default AiSynapseRing;

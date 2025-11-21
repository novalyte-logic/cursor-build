import React from 'react';

interface AiMoltenStreamProps {
  index?: number;
}

const AiMoltenStream: React.FC<AiMoltenStreamProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute w-[6px] h-[300px] bg-electric-blue/40 blur-sm
      animate-[moltenFlow_4s_linear_infinite]"
      style={{
        left: `${20 + index * 20}%`,
        top: "0%",
        animationDelay: `${index * 0.4}s`
      }}
    />
  );
}

export default AiMoltenStream;
import React from 'react';

interface AiLawSlabProps {
  index?: number;
}

const AiLawSlab: React.FC<AiLawSlabProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute w-40 h-16 rounded-md border border-electric-blue/40
      bg-electric-blue/10 backdrop-blur-sm
      animate-[slabFloat_9s_ease-in-out_infinite]"
      style={{
        left: `${10 + index * 15}%`,
        top: `${30 + Math.sin(index) * 15}%`,
        animationDelay: `${index * 0.6}s`
      }}
    />
  );
}

export default AiLawSlab;
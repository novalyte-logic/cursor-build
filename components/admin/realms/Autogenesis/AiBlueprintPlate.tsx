import React from 'react';

interface AiBlueprintPlateProps {
  index?: number;
}

const AiBlueprintPlate: React.FC<AiBlueprintPlateProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute w-24 h-24 border border-electric-blue/20 
      bg-electric-blue/10 blur-sm rounded-lg 
      animate-[plateRotate_9s_linear_infinite]"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDelay: `${index * 0.6}s`,
      }}
    />
  );
}

export default AiBlueprintPlate;
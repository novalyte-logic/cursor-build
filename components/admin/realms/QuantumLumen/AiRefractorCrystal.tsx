import React from 'react';

interface AiRefractorCrystalProps {
    index?: number;
}

const AiRefractorCrystal: React.FC<AiRefractorCrystalProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute w-6 h-6 bg-electric-blue/40 rotate-45 blur-sm animate-[crystalFloat_7s_linear_infinite]"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDelay: `${index * 0.2}s`
      }}
    />
  );
}

export default AiRefractorCrystal;

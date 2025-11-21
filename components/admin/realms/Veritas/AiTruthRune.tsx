import React from 'react';

interface AiTruthRuneProps {
  index?: number;
}

const AiTruthRune: React.FC<AiTruthRuneProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute text-electric-blue/60 text-2xl font-bold
      animate-[runeOrbit_10s_linear_infinite]"
      style={{
        left: `${50 + Math.sin(index * 0.9) * 35}%`,
        top: `${50 + Math.cos(index * 0.9) * 35}%`,
        animationDelay: `${index * 0.5}s`
      }}
    >
      ✧
    </div>
  );
}

export default AiTruthRune;

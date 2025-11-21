import React from 'react';

interface AiCrownGlyphProps {
  index?: number;
}

const AiCrownGlyph: React.FC<AiCrownGlyphProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute text-electric-blue/60 text-3xl font-bold 
                 animate-[glyphOrbit_14s_linear_infinite]"
      style={{
        left: `${50 + Math.sin(index * 1.1) * 30}%`,
        top: `${50 + Math.cos(index * 1.1) * 30}%`,
        animationDelay: `${index * 0.8}s`,
      }}
    >
      ✦
    </div>
  );
}

export default AiCrownGlyph;
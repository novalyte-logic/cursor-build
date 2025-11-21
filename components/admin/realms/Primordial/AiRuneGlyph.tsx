import React from 'react';

interface AiRuneGlyphProps {
  index?: number;
}

const AiRuneGlyph: React.FC<AiRuneGlyphProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute text-electric-blue/40 text-xs tracking-widest
                 animate-[glyphFloat_8s_linear_infinite]"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDelay: `${index * 0.2}s`
      }}
    >
      ✧
    </div>
  );
}

export default AiRuneGlyph;

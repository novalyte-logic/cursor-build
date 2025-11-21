import React from 'react';

interface AiCognitionSkullProps {
    index?: number;
}

const AiCognitionSkull: React.FC<AiCognitionSkullProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute w-12 h-16 rounded-full border border-electric-blue/40 
                 blur-sm animate-[skullFloat_7s_linear_infinite]"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDelay: `${index * 0.3}s`,
        transform: "rotate(12deg)",
      }}
    />
  );
}

export default AiCognitionSkull;
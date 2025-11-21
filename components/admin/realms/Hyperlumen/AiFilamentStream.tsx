import React from 'react';

interface AiFilamentStreamProps {
    index?: number;
}

const AiFilamentStream: React.FC<AiFilamentStreamProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute w-[2px] h-[200px] bg-electric-blue/40 blur-sm
                 animate-[filamentStreak_2.4s_linear_infinite]"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDelay: `${index * 0.3}s`
      }}
    />
  );
}

export default AiFilamentStream;
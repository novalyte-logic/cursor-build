import React from 'react';

interface AiMindEchoProps {
  index?: number;
}

const AiMindEcho: React.FC<AiMindEchoProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute w-2 h-2 rounded-full bg-electric-blue/60 blur-sm animate-[echoFloat_6s_linear_infinite]"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDelay: `${index * 0.15}s`,
      }}
    />
  );
}

export default AiMindEcho;

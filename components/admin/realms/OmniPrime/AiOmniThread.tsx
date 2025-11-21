import React from 'react';

// FIX: Converted component to a const typed with React.FC to correctly handle React's special props like 'key', resolving type errors when used in a list.
interface AiOmniThreadProps {
  index?: number;
}

const AiOmniThread: React.FC<AiOmniThreadProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute w-[2px] h-full bg-electric-blue/20 blur-sm
                 animate-[threadFlow_10s_linear_infinite]"
      style={{
        left: `${Math.random() * 100}%`,
        animationDelay: `${index * 0.15}s`
      }}
    />
  );
}

export default AiOmniThread;
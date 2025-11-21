import React from 'react';

// FIX: Converted component to a const typed with React.FC to correctly handle React's special props like 'key', resolving type errors when used in a list.
interface AiPulsarProps {
  index?: number;
}

const AiPulsar: React.FC<AiPulsarProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute w-6 h-6 rounded-full bg-electric-blue
                 animate-[pulsarPulse_3s_ease-in-out_infinite]"
      style={{
        left: `${20 + Math.random() * 60}%`,
        top: `${20 + Math.random() * 60}%`,
        animationDelay: `${index * 0.3}s`
      }}
    />
  );
}

export default AiPulsar;
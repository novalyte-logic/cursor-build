import React from 'react';

// FIX: Converted component to React.FC and defined a props interface to correctly handle React's special `key` prop, resolving the type error when used in a list.
interface AiFutureStringProps {
  index?: number;
}

const AiFutureString: React.FC<AiFutureStringProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute w-[2px] h-[120px] bg-electric-blue/20 blur-sm
                 animate-[futureDrift_7s_linear_infinite]"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${60 + Math.random() * 30}%`,
        animationDelay: `${index * 0.15}s`
      }}
    />
  );
}

export default AiFutureString;
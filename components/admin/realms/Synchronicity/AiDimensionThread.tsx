import React from 'react';

// FIX: Converted component to React.FC and defined a props interface to correctly handle React's special `key` prop, resolving the type error when used in a list.
interface AiDimensionThreadProps {
  index?: number;
}

const AiDimensionThread: React.FC<AiDimensionThreadProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute h-[2px] bg-electric-blue/30
                 animate-[threadFlow_6s_linear_infinite]"
      style={{
        width: "200%",
        left: "-50%",
        top: `${10 + index * 4}%`,
        animationDelay: `${index * 0.2}s`
      }}
    />
  );
}

export default AiDimensionThread;

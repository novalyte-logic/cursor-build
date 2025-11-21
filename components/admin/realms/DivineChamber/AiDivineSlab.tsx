import React from 'react';

// FIX: Changed component to be typed with React.FC to correctly handle React's special `key` prop, resolving the type error when used in a list.
const AiDivineSlab: React.FC<{ delay?: number }> = ({ delay = 0 }) => {
  const width = 200 + Math.random() * 200;

  return (
    <div
      className="absolute left-1/2 top-1/2 h-6 bg-electric-blue/20 rounded-xl blur-md animate-[slabFloat_5s_ease-in-out_infinite]"
      style={{
        width,
        marginLeft: -width / 2,
        animationDelay: `${delay}s`,
        transform: "translateY(-50%)",
      }}
    />
  );
}

export default AiDivineSlab;

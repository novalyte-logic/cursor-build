import React from 'react';

interface AiThoughtFragmentProps {
  index?: number;
}

const AiThoughtFragment: React.FC<AiThoughtFragmentProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute w-2 h-2 rounded-full bg-electric-blue/60 blur-sm animate-[fragmentRise_5s_linear_infinite]"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDelay: `${index * 0.05}s`
      }}
    />
  );
}

export default AiThoughtFragment;

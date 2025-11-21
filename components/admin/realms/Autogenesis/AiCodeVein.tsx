import React from 'react';

interface AiCodeVeinProps {
  index?: number;
}

const AiCodeVein: React.FC<AiCodeVeinProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute text-electric-blue/50 text-xs font-mono 
      animate-[codeFlow_4s_linear_infinite]"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDelay: `${index * 0.3}s`,
      }}
    >
      {`<>0110${index}AI/${Math.floor(Math.random() * 999)}</>`}
    </div>
  );
}

export default AiCodeVein;
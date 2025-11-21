import React from 'react';

interface AiHammerShockProps {
  index?: number;
}

const AiHammerShock: React.FC<AiHammerShockProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute left-1/2 top-1/2 rounded-full border border-electric-blue/30
      animate-[shockWave_6s_ease_infinite]"
      style={{
        width: `${300 + index * 120}px`,
        height: `${300 + index * 120}px`,
        marginLeft: `-${150 + index * 60}px`,
        marginTop: `-${150 + index * 60}px`,
        animationDelay: `${index * 1.2}s`
      }}
    />
  );
}

export default AiHammerShock;
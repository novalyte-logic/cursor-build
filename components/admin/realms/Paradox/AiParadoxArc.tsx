import React from 'react';

interface AiParadoxArcProps {
  index?: number;
}

const AiParadoxArc: React.FC<AiParadoxArcProps> = ({ index = 0 }) => {
  const delay = `${index * 0.6}s`;

  return (
    <div
      className="absolute w-[600px] h-[600px] rounded-full border border-electric-blue/20
                 animate-[arcSweep_7s_ease-in-out_infinite]"
      style={{
        left: "50%",
        top: "50%",
        marginLeft: "-300px",
        marginTop: "-300px",
        transform: "rotate(0deg)",
        animationDelay: delay
      }}
    />
  );
}

export default AiParadoxArc;
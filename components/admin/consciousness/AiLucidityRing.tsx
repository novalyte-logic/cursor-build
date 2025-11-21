import React from 'react';

const AiLucidityRing: React.FC = () => {
  return (
    <div className="relative w-48 h-48 flex items-center justify-center">
        <div className="absolute w-full h-full rounded-full border border-electric-blue animate-ping"></div>
        <div className="absolute w-3/4 h-3/4 rounded-full border border-electric-blue/50 animate-ping delay-500"></div>
    </div>
  );
};

export default AiLucidityRing;
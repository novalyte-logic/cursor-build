import React from 'react';

const AiBehaviorPulse: React.FC = () => {
  return (
    <div className="relative w-5 h-5 flex items-center justify-center">
      <div className="absolute w-full h-full bg-electric-blue rounded-full animate-ping opacity-75"></div>
      <div className="relative w-3 h-3 bg-electric-blue rounded-full"></div>
    </div>
  );
};

export default AiBehaviorPulse;
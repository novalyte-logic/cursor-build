import React from 'react';

const AiInsightEye: React.FC = () => {
  return (
    <div className="relative w-20 h-20">
      <div className="absolute inset-0 rounded-full border border-electric-blue animate-spin-slow"></div>
      <div className="absolute inset-4 rounded-full bg-electric-blue/40"></div>
    </div>
  );
};

export default AiInsightEye;
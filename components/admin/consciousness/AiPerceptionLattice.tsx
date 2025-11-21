import React from 'react';

const AiPerceptionLattice: React.FC = () => {
  return (
    <div className="grid grid-cols-8 gap-1 opacity-60">
      {[...Array(64)].map((_, i) => (
        <div
          key={i}
          className="w-4 h-4 bg-electric-blue/20 rounded-sm animate-pulse"
        ></div>
      ))}
    </div>
  );
};

export default AiPerceptionLattice;
import React from 'react';

export default function AiAxiomCore() {
  return (
    <div className="absolute left-1/2 top-1/2 
                    -translate-x-1/2 -translate-y-1/2">
      <div className="w-[300px] h-[300px] rounded-full 
                      bg-electric-blue/20 blur-[120px] animate-ping" />
      <div className="absolute w-[140px] h-[140px] rounded-full 
                      bg-electric-blue shadow-[0_0_200px_#3b82f6]" />
    </div>
  );
}
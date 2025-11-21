import React from 'react';

export default function AiForgeHammer() {
  return (
    <div className="absolute left-1/2 top-1/2 w-24 h-24
                    -translate-x-1/2 -translate-y-1/2">
      <div className="w-full h-full bg-electric-blue/40 blur-2xl
                      rounded-full animate-ping" />
      <div className="absolute inset-0 flex items-center justify-center">
        🔨
      </div>
    </div>
  );
}
import React from 'react';

export default function AiAscensionGrid() {
  return (
    <div className="grid grid-cols-10 gap-1 opacity-80">
      {[...Array(100)].map((_, i) => (
        <div
          key={i}
          className="w-2 h-2 bg-electric-blue/30 rounded-sm animate-pulse"
        ></div>
      ))}
    </div>
  );
}

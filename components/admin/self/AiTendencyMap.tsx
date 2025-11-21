import React from 'react';

export default function AiTendencyMap() {
  return (
    <div className="grid grid-cols-8 gap-1 opacity-70">
      {[...Array(64)].map((_, i) => (
        <div
          key={i}
          className="w-3 h-3 bg-purple-500/20 rounded-sm animate-pulse"
        ></div>
      ))}
    </div>
  );
}
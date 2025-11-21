import React from 'react';

export default function AiAscensionTimeline() {
  return (
    <div className="flex gap-3 mt-4">
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="w-3 h-3 rounded-full bg-electric-blue/40 animate-pulse"
        ></div>
      ))}
    </div>
  );
}

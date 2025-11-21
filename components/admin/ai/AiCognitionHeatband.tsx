import React from 'react';

export default function AiCognitionHeatband() {
  const bars = Array.from({ length: 10 }).map((_, i) => ({
    id: i,
    intensity: Math.random(),
  }));

  return (
    <div className="flex space-x-2">
      {bars.map((b) => (
        <div
          key={b.id}
          className="w-4 h-16 rounded-sm"
          style={{ backgroundColor: `rgba(41,105,255, ${b.intensity})` }}
        ></div>
      ))}
    </div>
  );
}

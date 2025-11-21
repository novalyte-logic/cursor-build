import React from 'react';

export default function AiIdentityTimeline() {
  return (
    <div className="flex gap-2 items-end">
      {[20, 40, 60, 80, 100, 90, 70, 85].map((v, i) => (
        <div
          key={i}
          className="w-2 bg-electric-blue/40 rounded-md"
          style={{ height: v }}
        ></div>
      ))}
    </div>
  );
}
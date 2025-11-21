import React from 'react';

export default function AiSignalLane({ intensity }: { intensity: number }) {
  return (
    <div className="h-2 w-full bg-[#1A1B20] rounded-full overflow-hidden">
      <div
        className="h-full bg-electric-blue"
        style={{ width: `${intensity}%` }}
      ></div>
    </div>
  );
}

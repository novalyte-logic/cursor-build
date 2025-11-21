import React from 'react';

export default function AiLoadBar({ value }: { value: number }) {
  return (
    <div className="w-full h-3 bg-[#1A1B20] rounded-full overflow-hidden">
      <div
        className="h-3 bg-electric-blue"
        style={{ width: `${value}%` }}
      ></div>
    </div>
  );
}

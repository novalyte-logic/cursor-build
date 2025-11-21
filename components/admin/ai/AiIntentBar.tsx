import React from 'react';

export default function AiIntentBar({ value }: { value: number }) {
  return (
    <div className="w-full bg-[#1A1B20] rounded-full h-3 overflow-hidden">
      <div
        className="h-full bg-electric-blue transition-all"
        style={{ width: `${value}%` }}
      ></div>
    </div>
  );
}
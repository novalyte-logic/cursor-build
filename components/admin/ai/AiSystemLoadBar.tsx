import React from 'react';

export default function AiSystemLoadBar({ value }: { value: number }) {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-4">
      <p className="text-white text-xs mb-2">System Load</p>
      <div className="w-full h-2 bg-[#1A1B20] rounded-full">
        <div
          className="h-2 bg-electric-blue rounded-full"
          style={{ width: `${value}%` }}
        ></div>
      </div>
    </div>
  );
}

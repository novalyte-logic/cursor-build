import React from 'react';

export default function RecConfidenceBar({ value }: { value: number }) {
  return (
    <div className="w-full bg-[#1A1B20] rounded-full h-2 overflow-hidden border border-cold-steel/50">
      <div className="bg-electric-blue h-full" style={{ width: value + '%' }}></div>
    </div>
  );
}
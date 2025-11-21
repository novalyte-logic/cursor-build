import React from 'react';

export default function AiCoherenceMeter({ value }: { value: number }) {
  return (
    <div className="w-48 bg-[#0E0F12] border border-cold-steel rounded-lg p-2">
      <div
        className="h-3 bg-electric-blue rounded-md transition-all duration-700"
        style={{ width: `${value}%` }}
      ></div>
      <p className="text-[10px] text-text-secondary mt-1">
        Self-Coherence Level
      </p>
    </div>
  );
}
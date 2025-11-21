import React from 'react';

export default function AiReflexVsDeliberate({ reflex, deliberate }: { reflex: number; deliberate: number }) {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-6 text-center">
      <p className="text-white text-sm font-medium mb-2">Action Mode</p>
      <p className="text-electric-blue text-2xl font-bold">{reflex}% Reflex</p>
      <p className="text-text-secondary text-xs mt-1">{deliberate}% Deliberate</p>
    </div>
  );
}

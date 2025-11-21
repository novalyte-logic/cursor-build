import React from 'react';

export default function AiStatePulse({ level }: { level: string | number }) {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-6 text-center">
      <p className="text-white text-sm font-semibold mb-2">State Pulse</p>
      <p className="text-electric-blue text-3xl font-bold">{level}</p>
      <p className="text-text-secondary text-xs mt-1">Affective energy level</p>
    </div>
  );
}

import React from 'react';

export default function AiScenarioProjection({ text }: { text: string }) {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-5">
      <p className="text-white text-sm font-semibold">Projected Outcome</p>
      <p className="text-text-secondary text-xs mt-2">{text}</p>
    </div>
  );
}

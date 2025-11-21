import React from 'react';

export default function AiIntentDelta({ value }: { value: number }) {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-lg px-4 py-2 text-sm text-white">
      Δ {value > 0 ? "+" : ""}
      {value} pts
    </div>
  );
}
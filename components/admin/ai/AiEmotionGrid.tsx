import React from 'react';
// import AiEmotionTile from "./AiEmotionTile";

export default function AiEmotionGrid({ emotions }: { emotions: { label: string; description: string; state: string; color: string; }[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {emotions.map((e, i) => (
        // FIX: Replaced AiEmotionTile with an inline implementation to correctly render the 'state' string
        // instead of a numeric 'value', and utilize the 'color' from the data.
        <div key={i} className="bg-[#0F1014] border border-cold-steel rounded-xl p-4 text-center">
            <p className="text-white text-sm font-semibold">{e.label}</p>
            <p className="text-xl font-bold mt-2" style={{ color: e.color }}>
              {e.state}
            </p>
            <p className="text-text-secondary text-xs mt-1">{e.description}</p>
        </div>
      ))}
    </div>
  );
}
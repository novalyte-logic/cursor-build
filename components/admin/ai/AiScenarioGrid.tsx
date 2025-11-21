import React from 'react';

export default function AiScenarioGrid({ items }: { items: { label?: string; title?: string; summary?: string; detail?: string; }[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {items.map((s, i) => (
        <div key={i} className="bg-[#0E0F12] border border-cold-steel rounded-xl p-5">
          <p className="text-white text-sm font-semibold">{s.label || s.title}</p>
          <p className="text-text-secondary text-xs mt-1">{s.detail || s.summary}</p>
        </div>
      ))}
    </div>
  );
}

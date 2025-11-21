import React from 'react';

export default function AiEmotionTile({ emotion }: { emotion: { label: string; value: number; desc: string; } }) {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-4 text-center">
      <p className="text-white text-sm font-semibold">{emotion.label}</p>
      <p className="text-electric-blue text-xl font-bold mt-2">{emotion.value}</p>
      <p className="text-text-secondary text-xs mt-1">{emotion.desc}</p>
    </div>
  );
}

import React from 'react';

export default function AiCognitiveIntensity({ value }: { value: number }) {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-6 text-center">
      <p className="text-white text-sm mb-1">Cognitive Intensity</p>
      <p className="text-electric-blue text-3xl font-bold">{value}%</p>
    </div>
  );
}

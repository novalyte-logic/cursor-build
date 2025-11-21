import React from 'react';

export default function AiScoreBreakdown({ factors }: { factors: { label: string; weight: number }[] }) {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-6">
      <p className="text-white text-lg font-medium mb-4">
        Score Breakdown
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {factors.map((f, i) => (
          // FIX: AiWeightChip doesn't accept a `label` prop. Replaced with a styled span to show the label and weight.
          <span key={i} className="px-3 py-1 text-xs rounded-full bg-[#1A1B20] border border-cold-steel text-electric-blue font-semibold">
            {f.label}: {f.weight}
          </span>
        ))}
      </div>
    </div>
  );
}
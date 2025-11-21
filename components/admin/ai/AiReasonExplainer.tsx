import React from 'react';

export default function AiReasonExplainer({ reasons }: { reasons: string[] }) {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-6">
      <p className="text-white text-lg font-semibold mb-3">Why AI Chose This</p>

      <ul className="space-y-2 pl-4">
        {reasons.map((r, i) => (
          <li key={i} className="text-text-secondary text-sm list-disc">
            {r}
          </li>
        ))}
      </ul>
    </div>
  );
}
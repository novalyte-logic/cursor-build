import React from 'react';

export default function AiDecisionTree({ steps }: { steps: string[] }) {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-6">
      <p className="text-white font-semibold text-lg mb-4">Decision Pathway</p>

      <div className="space-y-4">
        {steps.map((s, i) => (
          <div key={i} className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-electric-blue rounded-full mt-1 flex-shrink-0"></div>
            <p className="text-text-secondary text-sm">{s}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
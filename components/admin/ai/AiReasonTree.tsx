import React from 'react';
import AiReasonNode from "./AiReasonNode";

export default function AiReasonTree({ steps }: { steps: { label: string; description: string; weight: number; }[] }) {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-6">
      <p className="text-white font-medium mb-4">Decision Reasoning Path</p>

      <div className="flex items-center space-x-4 overflow-x-auto pb-4">
        {steps.map((step, i) => (
          <div key={i} className="flex items-center space-x-4 flex-shrink-0">
            <AiReasonNode node={step} />
            {i < steps.length - 1 && (
              <div className="w-12 h-1 bg-[#2C2D33] rounded-full"></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

import React from 'react';

export default function AiPredictiveSeed({ id }: { id: number }) {
  return (
    <div className="bg-[#0F1014] border border-electric-blue p-3 rounded-lg">
      <p className="text-electric-blue text-xs font-bold">
        Predictive Seed #{id}
      </p>
      <p className="text-text-secondary text-[10px] mt-1">
        New AI subsystem (simulated).
      </p>
    </div>
  );
}

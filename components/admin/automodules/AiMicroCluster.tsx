import React from 'react';

export default function AiMicroCluster({ label }: { label: string }) {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-4">
      <p className="text-electric-blue text-xs font-bold">{label}</p>
      <p className="text-text-secondary text-[10px] mt-2">
        Auto-generated micro-cluster (simulated).
      </p>
    </div>
  );
}

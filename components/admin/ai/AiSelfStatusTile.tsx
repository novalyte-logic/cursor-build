import React from 'react';

export default function AiSelfStatusTile({ label, value }: { label: string; value: string; }) {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-4">
      <p className="text-white text-xs font-semibold">{label}</p>
      <p className="text-electric-blue text-xl font-bold mt-1">{value}</p>
    </div>
  );
}

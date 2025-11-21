import React from 'react';

export default function AiSelfRadar({ label }: { label: string; }) {
  return (
    <div className="bg-[#1A1B20] border border-cold-steel rounded-xl p-6 text-center">
      <p className="text-white text-sm font-semibold mb-2">{label}</p>
      <div className="w-24 h-24 bg-[#0F1014] rounded-full border border-cold-steel mx-auto"></div>
    </div>
  );
}

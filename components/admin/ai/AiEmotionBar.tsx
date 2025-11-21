import React from 'react';

export default function AiEmotionBar({ label, value }: { label: string; value: number; }) {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-5">
      <p className="text-white text-sm font-medium mb-2">{label}</p>
      <div className="w-full h-3 bg-[#1A1B20] rounded-full overflow-hidden">
        <div className="h-full bg-electric-blue" style={{ width: `${value}%` }}></div>
      </div>
      <p className="text-text-secondary text-xs mt-2">{value}% intensity</p>
    </div>
  );
}

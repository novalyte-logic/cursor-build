import React from 'react';

export default function AiBiasMeter({ value }: { value: number }) {
  const pct = Math.min(Math.max(value, 0), 100);

  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-6">
      <p className="text-white text-sm font-medium mb-3">Bias Index</p>
      <div className="w-full h-3 bg-[#1A1B20] rounded-full overflow-hidden">
        <div
          style={{ width: `${pct}%` }}
          className={`h-3 rounded-full transition-all ${
            pct < 33
              ? "bg-green-400"
              : pct < 66
              ? "bg-yellow-400"
              : "bg-red-400"
          }`}
        ></div>
      </div>
      <p className="text-text-secondary text-xs mt-2">
        Score: {pct} / 100 (Lower is better)
      </p>
    </div>
  );
}

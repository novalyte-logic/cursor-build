import React from 'react';

export default function AiSeverityMeter({ value }: { value: number }) {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-6">
      <p className="text-white font-medium mb-4">Symptom Severity</p>

      <div className="w-full h-3 bg-[#1A1B20] rounded-full overflow-hidden">
        <div
          className="h-full bg-red-500"
          style={{ width: `${value}%` }}
        ></div>
      </div>

      <p className="text-text-secondary text-xs mt-2">
        Severity Level: {value}%
      </p>
    </div>
  );
}
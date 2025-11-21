import React from 'react';

export default function AiCalibrationBar({ value }: { value: number }) {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-5">
      <p className="text-white text-sm font-semibold">Calibration Level</p>
      <div className="w-full h-3 bg-[#1A1B20] rounded-full mt-3">
        <div
          className="h-3 bg-electric-blue rounded-full"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

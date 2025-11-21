import React from 'react';

export default function AiCorrelationRing({ percent }: { percent: number }) {
  const angle = (percent / 100) * 360;
  const circumference = 2 * Math.PI * 40;
  const strokeDashoffset = circumference - (percent / 100) * circumference;

  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-6 flex flex-col items-center">
      <p className="text-white text-sm mb-3">Correlation Strength</p>

      <div className="relative w-24 h-24">
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="40"
            stroke="#2C2D33"
            strokeWidth="8"
            fill="none"
          />
          <circle
            cx="50"
            cy="50"
            r="40"
            stroke="#4FC3F7"
            strokeWidth="8"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            transform="rotate(-90 50 50)"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-electric-blue text-lg font-semibold">{percent}%</span>
        </div>
      </div>
    </div>
  );
}
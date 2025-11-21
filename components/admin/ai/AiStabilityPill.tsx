import React from 'react';

export default function AiStabilityPill({ level }: { level: 'Stable' | 'Moderate' | 'Critical' }) {
  const color =
    level === "Stable"
      ? "bg-green-600"
      : level === "Moderate"
      ? "bg-yellow-500"
      : "bg-red-500";

  return (
    <span className={`${color} px-4 py-1 rounded-full text-xs font-semibold text-black`}>
      {level}
    </span>
  );
}

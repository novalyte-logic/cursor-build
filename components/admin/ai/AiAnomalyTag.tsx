import React from 'react';

export default function AiAnomalyTag({ level }: { level: 'low' | 'medium' | 'high' }) {
  const styles = {
    low: "text-yellow-400 border-yellow-400",
    medium: "text-orange-400 border-orange-400",
    high: "text-red-400 border-red-400",
  };

  const labels = {
    low: "Low Anomaly",
    medium: "Medium Anomaly",
    high: "Critical Anomaly",
  };

  return (
    <span
      className={
        "px-3 py-1 text-xs border rounded-lg bg-[#1A1B20] " + styles[level]
      }
    >
      {labels[level]}
    </span>
  );
}
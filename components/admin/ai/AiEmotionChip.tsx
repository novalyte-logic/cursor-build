import React from 'react';

export default function AiEmotionChip({ label, color }: { label: string; color: string; }) {
  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold text-black`}
      style={{ backgroundColor: color }}
    >
      {label}
    </span>
  );
}

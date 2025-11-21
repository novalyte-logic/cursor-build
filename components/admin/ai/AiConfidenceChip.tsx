import React from 'react';

export default function AiConfidenceChip({ value }: { value: number }) {
  return (
    <span className="bg-electric-blue text-black rounded-full text-xs px-3 py-1 font-semibold">
      {value}% confidence
    </span>
  );
}

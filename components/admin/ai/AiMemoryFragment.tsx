import React from 'react';

interface AiMemoryFragmentProps {
  fragment: { label: string; detail: string };
}

export default function AiMemoryFragment({ fragment }: AiMemoryFragmentProps) {
  return (
    <div className="bg-[#1A1B20] border border-cold-steel rounded-xl p-4">
      <p className="text-white text-sm font-semibold">{fragment.label}</p>
      <p className="text-text-secondary text-xs mt-1">{fragment.detail}</p>
    </div>
  );
}

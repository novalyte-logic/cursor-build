import React from 'react';

export default function AiFragmentTile({ text }: { text: string }) {
  return (
    <div className="bg-[#0F1014] border border-cold-steel p-4 rounded-xl">
      <p className="text-text-secondary text-[11px]">{text}</p>
    </div>
  );
}

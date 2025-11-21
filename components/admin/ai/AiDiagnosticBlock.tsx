import React from 'react';

export default function AiDiagnosticBlock({ title, text }: { title: string; text: string; }) {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-5">
      <p className="text-white text-sm font-semibold">{title}</p>
      <p className="text-text-secondary text-xs mt-2">{text}</p>
    </div>
  );
}

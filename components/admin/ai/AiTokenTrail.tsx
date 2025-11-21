import React from 'react';

export default function AiTokenTrail({ tokens }: { tokens: string[] }) {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-4 space-y-2">
      {tokens.map((t, i) => (
        <p key={i} className="text-text-secondary text-xs">
          • {t}
        </p>
      ))}
    </div>
  );
}

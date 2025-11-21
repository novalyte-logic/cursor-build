import React from 'react';

export default function AiLogStream({ logs }: { logs: { timestamp: string; message: string; }[] }) {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-5 h-64 overflow-y-auto font-mono text-xs text-text-secondary">
      {logs.map((l, i) => (
        <p key={i} className="mb-1">
          {l.timestamp} — <span className="text-white">{l.message}</span>
        </p>
      ))}
    </div>
  );
}
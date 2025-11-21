import React from 'react';

export default function AiEventLog({ logs }: { logs: string[] }) {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-6 h-full">
      <p className="text-white font-semibold mb-4">Event Log</p>

      <div className="space-y-3 overflow-y-auto max-h-72 font-mono text-sm">
        {logs.map((l, i) => (
          <div key={i} className="text-text-secondary">
            <span className="text-electric-blue/50 mr-2">{'>'}</span>{l}
          </div>
        ))}
      </div>
    </div>
  );
}

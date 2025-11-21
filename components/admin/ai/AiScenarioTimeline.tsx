import React from 'react';

export default function AiScenarioTimeline({ events }: { events: string[] }) {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-5">
      {events.map((e, i) => (
        <p key={i} className="text-text-secondary text-xs mb-1">• {e}</p>
      ))}
    </div>
  );
}

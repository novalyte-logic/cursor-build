import React from 'react';

export default function AiThoughtTimeline({ events }: { events: string[] }) {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-6">
      <p className="text-white font-medium mb-4">Thought Timeline</p>

      <div className="space-y-3">
        {events.map((e, i) => (
          <div key={i} className="flex items-start gap-3">
            <div className="w-2 h-2 bg-electric-blue rounded-full mt-1"></div>
            <p className="text-text-secondary text-xs">{e}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

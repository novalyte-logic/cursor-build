import React from 'react';

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiTimelineEventProps {
  event: { title: string; description: string; tags: string[]; timestamp: string; };
}

const AiTimelineEvent: React.FC<AiTimelineEventProps> = ({ event }) => {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-4">
      <p className="text-white font-semibold text-sm">{event.title}</p>
      <p className="text-text-secondary text-xs mt-1">{event.description}</p>

      <div className="flex gap-2 mt-3 flex-wrap">
        {event.tags.map((t, i) => (
          <span
            key={i}
            className="px-2 py-1 bg-electric-blue text-black text-[10px] font-bold rounded-md"
          >
            {t}
          </span>
        ))}
      </div>

      <p className="text-text-tertiary text-[11px] mt-3">
        {event.timestamp}
      </p>
    </div>
  );
}

export default AiTimelineEvent;

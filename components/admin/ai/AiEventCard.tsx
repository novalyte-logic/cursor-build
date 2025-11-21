import React from 'react';

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiEventCardProps {
  event: { title: string; timestamp: string };
  onSelect: (event: any) => void;
}

const AiEventCard: React.FC<AiEventCardProps> = ({ event, onSelect }) => {
  return (
    <div
      className="bg-[#0F1014] border border-cold-steel rounded-xl p-5 cursor-pointer hover:bg-[#111217] transition"
      onClick={() => onSelect(event)}
    >
      <p className="text-white font-semibold">{event.title}</p>
      <p className="text-text-secondary text-xs mt-1">{event.timestamp}</p>
    </div>
  );
}

export default AiEventCard;

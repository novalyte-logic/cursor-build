import React from 'react';

interface AiBehaviorNodeProps {
  event: {
    title: string;
    description: string;
    timestamp: string;
    tags: string[];
  };
}

const AiBehaviorNode: React.FC<AiBehaviorNodeProps> = ({ event }) => {
  return (
    <div className="bg-obsidian-smoke border border-cold-steel rounded-xl p-5 shadow-[0_0_20px_rgba(41,105,255,0.1)] w-full max-w-md">
      <div className="flex justify-between items-start">
        <h3 className="text-white font-semibold text-base">{event.title}</h3>
        <p className="text-text-tertiary text-xs font-mono">{event.timestamp}</p>
      </div>
      <p className="text-text-secondary text-sm mt-2">{event.description}</p>
      <div className="flex flex-wrap gap-2 mt-4">
        {event.tags.map((tag, index) => (
          <span key={index} className="px-2 py-1 bg-electric-blue/10 text-electric-blue text-[10px] font-bold rounded-md border border-electric-blue/30">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default AiBehaviorNode;
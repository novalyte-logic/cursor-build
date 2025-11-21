import React from 'react';

interface AiTimelineEventProps {
  title: string;
  detail: string;
}

const AiTimelineEvent: React.FC<AiTimelineEventProps> = ({ title, detail }) => {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-5">
      <p className="text-white text-sm font-semibold">{title}</p>
      <p className="text-text-secondary text-xs mt-2">{detail}</p>
    </div>
  );
};

export default AiTimelineEvent;

import React from 'react';
import AiBehaviorNode from './AiBehaviorNode';
import AiBehaviorPulse from './AiBehaviorPulse';
import AiBehaviorTrail from './AiBehaviorTrail';

interface BehaviorEvent {
  title: string;
  description: string;
  timestamp: string;
  tags: string[];
}

interface AiBehaviorTimelineV2Props {
  events: BehaviorEvent[];
}

const AiBehaviorTimelineV2: React.FC<AiBehaviorTimelineV2Props> = ({ events }) => {
  return (
    <div className="relative">
      <div className="absolute left-6 top-0 bottom-0 w-px bg-cold-steel/30"></div>
      <div className="space-y-4">
        {events.map((event, index) => (
          <div key={index} className="relative pl-16">
            <div className="absolute top-5 left-3.5 flex flex-col items-center">
              <AiBehaviorPulse />
              {index < events.length - 1 && <AiBehaviorTrail />}
            </div>
            <AiBehaviorNode event={event} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default AiBehaviorTimelineV2;
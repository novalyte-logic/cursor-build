import React from "react";
import AiTimelineEvent from "./AiTimelineEvent";
import AiTimelineRail from "./AiTimelineRail";

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiTimelineClusterProps {
  cluster: { events: any[] };
}

const AiTimelineCluster: React.FC<AiTimelineClusterProps> = ({ cluster }) => {
  return (
    <div className="flex gap-6 items-start">
      <div className="flex flex-col items-center h-full">
        <div className="w-4 h-4 bg-electric-blue rounded-full flex-shrink-0"></div>
        <AiTimelineRail />
      </div>
      <div className="flex-1 space-y-4">
        {cluster.events.map((ev, i) => (
          <AiTimelineEvent key={i} event={ev} />
        ))}
      </div>
    </div>
  );
}

export default AiTimelineCluster;

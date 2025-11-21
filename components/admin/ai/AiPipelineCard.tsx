import React from 'react';

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiPipelineCardProps {
  pipeline: { name: string; status: 'running' | 'queued' | 'failed' | 'completed'; lastRun: string; progress: number };
}

const AiPipelineCard: React.FC<AiPipelineCardProps> = ({ pipeline }) => {
  const statusColors = {
    running: "text-electric-blue",
    queued: "text-yellow-400",
    failed: "text-red-400",
    completed: "text-green-400",
  };

  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-5">
      <div className="flex justify-between items-center mb-3">
        <p className="text-white font-semibold">{pipeline.name}</p>
        <span className={`${statusColors[pipeline.status]} text-sm`}>
          {pipeline.status.toUpperCase()}
        </span>
      </div>

      <p className="text-text-secondary text-xs">
        Last Run: {pipeline.lastRun}
      </p>

      <div className="mt-4 h-2 w-full bg-[#1A1B20] rounded-full overflow-hidden">
        <div
          className="bg-electric-blue h-2 transition-all"
          style={{ width: pipeline.progress + "%" }}
        ></div>
      </div>
    </div>
  );
}

export default AiPipelineCard;

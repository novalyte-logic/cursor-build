import React from 'react';

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiIngestionCardProps {
  ingest: { stream: string; status: 'normal' | 'delayed' | 'failed'; lastBatch: string; };
}

const AiIngestionCard: React.FC<AiIngestionCardProps> = ({ ingest }) => {
  const colors = {
    normal: "text-green-400",
    delayed: "text-yellow-400",
    failed: "text-red-400",
  };

  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-5">
      <p className="text-white font-semibold">{ingest.stream}</p>

      <p className={`mt-2 text-sm ${colors[ingest.status]}`}>
        {ingest.status.toUpperCase()}
      </p>

      <p className="text-text-secondary text-xs mt-2">
        Last Batch: {ingest.lastBatch}
      </p>
    </div>
  );
}

export default AiIngestionCard;

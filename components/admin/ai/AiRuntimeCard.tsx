import React from 'react';
import AiStatusPill from "./AiStatusPill";
import AiSparkline from "./AiSparkline";
import AiLoadBar from "./AiLoadBar";

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiRuntimeCardProps {
  metric: { label: string; status: 'good' | 'warn' | 'fail'; description: string; load: number; sparkline: number[] };
}

const AiRuntimeCard: React.FC<AiRuntimeCardProps> = ({ metric }) => {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-6">
      <div className="flex justify-between items-center mb-3">
        <p className="text-white font-semibold">{metric.label}</p>
        <AiStatusPill status={metric.status} />
      </div>

      <p className="text-text-secondary text-xs mb-4">{metric.description}</p>

      <AiSparkline values={metric.sparkline} />

      <div className="mt-4">
        <AiLoadBar value={metric.load} />
        <p className="text-text-secondary text-xs mt-1">
          Load: {metric.load}%
        </p>
      </div>
    </div>
  );
}

export default AiRuntimeCard;

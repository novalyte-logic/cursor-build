import React from 'react';
import AiAnomalyTag from "./AiAnomalyTag";
import AiSparkline from "./AiSparkline";

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiSignalPanelProps {
  signal: { label: string; anomaly: 'low' | 'medium' | 'high'; timestamp: string; };
}

const AiSignalPanel: React.FC<AiSignalPanelProps> = ({ signal }) => {
  // FIX: The AiSparkline component expects a `values` prop (an array of numbers), not a `title`. Placeholder data has been added to satisfy the component's requirement.
  const sparklineData = Array.from({ length: 20 }, () => 5 + Math.floor(Math.random() * 30));
  
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <p className="text-white text-lg font-medium">{signal.label}</p>
        <AiAnomalyTag level={signal.anomaly} />
      </div>

      <p className="text-text-secondary text-xs mb-4">
        Last update: {signal.timestamp}
      </p>

      <AiSparkline values={sparklineData} />
    </div>
  );
}

export default AiSignalPanel;

import React from 'react';
import AiSignalHeatmap from "../../../components/admin/ai/AiSignalHeatmap";
import AiSignalPanel from "../../../components/admin/ai/AiSignalPanel";

export default function AiSignalsVisualizerPage() {
  const signals = [
    { label: "User Behavior Score", anomaly: "low" as const, timestamp: "Just now" },
    { label: "Vendor Ranking Flow", anomaly: "medium" as const, timestamp: "2m ago" },
    { label: "Product Interest Map", anomaly: "high" as const, timestamp: "5m ago" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold text-white mb-6">
        AI Signals Visualizer
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <AiSignalHeatmap title="Hourly Engagement Heatmap" />
        <AiSignalHeatmap title="Marketplace Activity Heatmap" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {signals.map((s, i) => (
          <AiSignalPanel key={i} signal={s} />
        ))}
      </div>
    </div>
  );
}
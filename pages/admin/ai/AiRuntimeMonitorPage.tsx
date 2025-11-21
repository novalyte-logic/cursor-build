import React from 'react';
import AiRuntimeCard from "../../../components/admin/ai/AiRuntimeCard";

export default function AiRuntimeMonitorPage() {
  const metrics = [
    {
      label: "Signal Processing Load",
      status: "good" as const,
      description: "Tracks the current load on AI’s signal parsing system.",
      load: 42,
      sparkline: Array.from({ length: 20 }, () => 5 + Math.floor(Math.random() * 25)),
    },
    {
      label: "Prediction Engine Activity",
      status: "warn" as const,
      description: "Shows model inference activity levels.",
      load: 68,
      sparkline: Array.from({ length: 20 }, () => 10 + Math.floor(Math.random() * 30)),
    },
    {
      label: "Vendor Sync Pipeline",
      status: "good" as const,
      description: "Measures sync jobs with vendor APIs.",
      load: 33,
      sparkline: Array.from({ length: 20 }, () => 4 + Math.floor(Math.random() * 20)),
    },
    {
      label: "AI Memory Recall",
      status: "good" as const,
      description: "Monitors how often memory nodes are accessed.",
      load: 29,
      sparkline: Array.from({ length: 20 }, () => 3 + Math.floor(Math.random() * 15)),
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold text-white mb-6">
        AI Runtime Monitor
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {metrics.map((m, i) => (
          <AiRuntimeCard key={i} metric={m} />
        ))}
      </div>
    </div>
  );
}

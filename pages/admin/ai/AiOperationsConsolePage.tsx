import React from 'react';
import AiPipelineCard from "../../../components/admin/ai/AiPipelineCard";
import AiRuntimeCard from "../../../components/admin/ai/AiRuntimeCard";
import AiIngestionCard from "../../../components/admin/ai/AiIngestionCard";
import AiLogStream from "../../../components/admin/ai/AiLogStream";

export default function AiOperationsConsolePage() {
  const pipelines = [
    { name: "Daily Vendor Refresh", status: "running" as const, lastRun: "Now", progress: 72 },
    { name: "User Behavior Sync", status: "queued" as const, lastRun: "10:14 AM", progress: 0 },
    { name: "Product Interest Processor", status: "completed" as const, lastRun: "8:02 AM", progress: 100 },
    { name: "Anomaly Detection Job", status: "failed" as const, lastRun: "Yesterday", progress: 0 },
  ];

  // FIX: The AiRuntimeCard component expects a `metric` prop with a specific shape. The `runtimes` data has been updated to match this shape, and the prop passed to the component has been changed from `runtime` to `metric`.
  const runtimes = [
    { 
      label: "AI Engine Runtime", 
      status: "good" as const, 
      description: "Monitors the core AI processing engine.", 
      load: 68, 
      sparkline: Array.from({ length: 20 }, () => 10 + Math.floor(Math.random() * 25))
    },
    { 
      label: "Recommendation Engine", 
      status: "warn" as const, 
      description: "Tracks the product recommendation service.", 
      load: 52, 
      sparkline: Array.from({ length: 20 }, () => 5 + Math.floor(Math.random() * 30))
    },
  ];

  const ingestions = [
    { stream: "Vendor Data Stream", status: "normal" as const, lastBatch: "5 min ago" },
    { stream: "Product Catalog Feed", status: "delayed" as const, lastBatch: "19 min ago" },
    { stream: "User Event Tracking", status: "failed" as const, lastBatch: "1 hr ago" },
  ];

  const logs = [
    { timestamp: "10:14:03", message: "Queued job: User Behavior Sync" },
    { timestamp: "10:14:01", message: "Pipeline started: Vendor Refresh" },
    { timestamp: "10:13:22", message: "Runtime heartbeat OK" },
    { timestamp: "10:12:58", message: "Ingestion delay detected: Product Catalog" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold text-white mb-6">AI Operations Console</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {pipelines.map((p, i) => (
          <AiPipelineCard key={i} pipeline={p} />
        ))}
      </div>

      <h2 className="text-xl font-semibold text-white mb-4">Runtimes</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {runtimes.map((r, i) => (
          <AiRuntimeCard key={i} metric={r} />
        ))}
      </div>

      <h2 className="text-xl font-semibold text-white mb-4">Ingestion Streams</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {ingestions.map((g, i) => (
          <AiIngestionCard key={i} ingest={g} />
        ))}
      </div>

      <h2 className="text-xl font-semibold text-white mb-4">Log Stream</h2>
      <AiLogStream logs={logs} />
    </div>
  );
}
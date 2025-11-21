import React from 'react';
import AiSignalFlowMap from "../../../components/admin/ai/AiSignalFlowMap";
import AiSignalLegend from "../../../components/admin/ai/AiSignalLegend";

export default function AiSignalOrchestratorPage() {
  const flow = [
    {
      node: {
        label: "User Event Stream",
        type: "input" as const,
      },
    },
    {
      node: {
        label: "Signal Normalizer",
        type: "transform" as const,
      },
    },
    {
      node: {
        label: "Behavioral Scorer",
        type: "transform" as const,
      },
    },
    {
      node: {
        label: "AI Output Generator",
        type: "output" as const,
      },
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold text-white mb-6">
        AI Signal Orchestrator
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        <div className="lg:col-span-2">
          <AiSignalFlowMap flow={flow} />
        </div>
        <AiSignalLegend />
      </div>
    </div>
  );
}

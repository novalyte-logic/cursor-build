import React from 'react';
import AiTraceLine from "../../../components/admin/memory/AiTraceLine";

export default function AiReasoningTracePage() {
  const traces = [
    "Detected anomaly in Cryo market — storing memory.",
    "Cross-referencing vendor activity with male demographic cluster (Age 35-49).",
    "Triggered new insight for product recommendations engine.",
    "Updated internal risk thresholds for IV Therapy kits based on supply chain signals.",
    "Recalculating confidence score for 'Regenerative Devices' trend prediction.",
    "Memory decay initiated for outdated semantic search terms.",
    "Reasoning path concluded. Output sent to action dispatcher."
  ];

  return (
    <div className="p-8">
      <h1 className="text-white text-2xl font-semibold mb-6">AI Reasoning Trace</h1>
      <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-6">
        {traces.map((t, i) => (
            <AiTraceLine key={i} text={t} />
        ))}
      </div>
    </div>
  );
}

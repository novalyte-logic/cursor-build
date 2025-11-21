import React from 'react';
import AiMemoryCluster from "../../../components/admin/ai/AiMemoryCluster";
import AiMemoryHeatmap from "../../../components/admin/ai/AiMemoryHeatmap";
import AiMemoryDetail from "../../../components/admin/ai/AiMemoryDetail";

export default function AiMemoryGridPage() {
  // FIX: Replaced 'duration' with 'weight' in the cluster items to provide the correct data structure for the AiMemoryTile component, which expects a weight value.
  const clusters = [
    {
      name: "User Intent Signals",
      items: [
        { label: "HRT Interest", type: "intent", weight: 0.8 },
        { label: "Supplements Behavior", type: "behavior", weight: 0.6 },
        { label: "Diagnostics Pattern", type: "pattern", weight: 0.9 },
      ],
    },
    {
      name: "Vendor Reliability Profiles",
      items: [
        { label: "On-time Delivery", type: "vendor-score", weight: 0.95 },
        { label: "Slow Restock Events", type: "anomaly", weight: 0.7 },
      ],
    },
    {
      name: "Product Affinity Models",
      items: [
        { label: "Red Light Therapy", type: "affinity", weight: 0.75 },
        { label: "IV Therapy", type: "affinity", weight: 0.65 },
      ],
    },
  ];

  const heatmap = Array.from({ length: 50 }, () =>
    Math.floor(Math.random() * 100)
  );

  const detail = {
    label: "Diagnostics Pattern",
    type: "pattern",
    duration: "long-term",
    description:
      "AI has detected a consistent user pattern of exploring diagnostic devices before supplement categories.",
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold text-white mb-6">AI Memory Grid</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <AiMemoryHeatmap matrix={heatmap} />
        <AiMemoryDetail memory={detail} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* FIX: Wrapped AiMemoryCluster in a div to pass the key prop correctly and resolve the type error. */}
        {clusters.map((c, i) => (
          <div key={i}>
            <AiMemoryCluster cluster={c} />
          </div>
        ))}
      </div>
    </div>
  );
}

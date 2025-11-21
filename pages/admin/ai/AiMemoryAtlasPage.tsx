import React from "react";
import AiMemoryGrid from "../../../components/admin/ai/AiMemoryGrid";
import AiMemoryClusterCard from "../../../components/admin/ai/AiMemoryClusterCard";
import AiMemoryHeatmap from "../../../components/admin/ai/AiMemoryHeatmap";

export default function AiMemoryAtlasPage() {
  const memories = [
    { label: "Viewed TRT Kits", type: "behavior", weight: 0.82 },
    { label: "Age Cluster: 30-39", type: "demographic", weight: 0.61 },
    { label: "Search: Fatigue", type: "semantic", weight: 0.91 },
    { label: "Interest: Weight Loss", type: "behavior", weight: 0.74 },
    { label: "Vendor: Cryotherapy", type: "vendor", weight: 0.45 },
    { label: "Browsing Depth: High", type: "engagement", weight: 0.76 },
    { label: "Viewed Peptide Products", type: "behavior", weight: 0.67 },
    { label: "Time-on-site 6m+", type: "engagement", weight: 0.58 },
  ];

  const clusters = [
    {
      name: "Behavioral Cluster",
      description: "Signals related to user browsing and behavioral patterns.",
      items: ["TRT Interest", "Peptides", "Red Light Therapy"],
    },
    {
      name: "Semantic Cluster",
      description: "Signals based on keywords and semantic intent.",
      items: ["Fatigue", "Muscle Recovery", "Hormonal Imbalance"],
    },
  ];

  const heatmap = Array.from({ length: 64 }, () =>
    10 + Math.floor(Math.random() * 90)
  );

  return (
    <div>
      <h1 className="text-2xl font-semibold text-white mb-6">
        AI Memory Atlas
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
            <AiMemoryGrid memories={memories} />
        </div>

        <div className="space-y-6">
          {clusters.map((c, i) => (
            <AiMemoryClusterCard key={i} cluster={c} />
          ))}
          <AiMemoryHeatmap matrix={heatmap} />
        </div>
      </div>
    </div>
  );
}

import React from "react";
import AiSignalNode from "../../../components/admin/ai/AiSignalNode";
import AiSignalLane from "../../../components/admin/ai/AiSignalLane";
import AiSignalCluster from "../../../components/admin/ai/AiSignalCluster";
import AiSignalHeatBox from "../../../components/admin/ai/AiSignalHeatBox";
import AiSignalBridge from "../../../components/admin/ai/AiSignalBridge";

export default function AiSignalMatrixPage() {

  const nodes = [
    { label: "Input Signal", strength: 82 },
    { label: "Normalized Signal", strength: 71 },
    { label: "Processed Signal", strength: 63 },
    { label: "Output Signal", strength: 89 },
  ];

  const clusters = [
    {
      name: "Engagement Signal Cluster",
      description: "Patterns derived from user activity intensity.",
      values: Array.from({ length: 16 }, () => 30 + Math.floor(Math.random() * 70)),
    },
    {
      name: "Cognitive Load Cluster",
      description: "Processing intensity of incoming signals.",
      values: Array.from({ length: 16 }, () => 20 + Math.floor(Math.random() * 80)),
    }
  ];

  const heatmap = Array.from({ length: 80 }, () => 10 + Math.floor(Math.random() * 90));

  return (
    <div>
      <h1 className="text-2xl font-semibold text-white mb-8">AI Signal Matrix</h1>

      {/* Top Row: Signal Strength Nodes */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        {/* FIX: Wrapped AiSignalNode in a div to pass the key prop correctly and resolve the type error. */}
        {nodes.map((n, i) => (
          <div key={i}>
            <AiSignalNode node={n} />
          </div>
        ))}
      </div>

      {/* Signal Flow Lanes */}
      <div className="space-y-4 mb-12">
        <AiSignalLane intensity={72} />
        <AiSignalLane intensity={54} />
        <AiSignalLane intensity={88} />
      </div>

      {/* Heatmap */}
      <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-6 mb-12">
        <p className="text-white font-medium mb-4">Signal Intensity Heatmap</p>

        <div className="grid grid-cols-10 gap-1">
          {heatmap.map((v, i) => (
            <AiSignalHeatBox key={i} value={v} />
          ))}
        </div>
      </div>

      {/* Clusters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {clusters.map((c, i) => (
          <AiSignalCluster key={i} cluster={c} />
        ))}
      </div>

    </div>
  );
}

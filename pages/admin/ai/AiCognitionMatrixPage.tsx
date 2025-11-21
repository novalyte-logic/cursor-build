import React from "react";
import AiCognitionLayer from "../../../components/admin/ai/AiCognitionLayer";
import AiCognitionHeatband from "../../../components/admin/ai/AiCognitionHeatband";
import AiCognitionBranch from "../../../components/admin/ai/AiCognitionBranch";
import AiTokenTrail from "../../../components/admin/ai/AiTokenTrail";
import AiCognitiveIntensity from "../../../components/admin/ai/AiCognitiveIntensity";
import AiMemoryFragment from "../../../components/admin/ai/AiMemoryFragment";
import AiReasoningDepth from "../../../components/admin/ai/AiReasoningDepth";

export default function AiCognitionMatrixPage() {
  const layers = [
    { label: "Layer 1 — Signal Intake", desc: "Processes raw behavioral input." },
    { label: "Layer 2 — Semantic Mapping", desc: "Assigns meaning to inputs." },
    { label: "Layer 3 — Weight Calibration", desc: "Adjusts internal scoring bias." },
    { label: "Layer 4 — Decision Merge", desc: "Combines multiple reasoning paths." },
  ];

  const branches = [
    { title: "Branch A", reason: "High relevance from category signals." },
    { title: "Branch B", reason: "Vendor reliability factor elevated." },
    { title: "Branch C", reason: "User history suggests strong affinity." },
  ];

  const tokens = [
    "query: performance products",
    "signal: vendor-engagement",
    "score: 0.87",
    "correlation: strong",
  ];

  const fragments = [
    { label: "User Bias", detail: "Interest in recovery tools." },
    { label: "Vendor Context", detail: "Apex Performance high match." },
    { label: "Category Drift", detail: "Shift toward supplements." },
  ];

  return (
    <div>
      <h1 className="text-2xl sm:text-3xl font-semibold text-white mb-8">
        AI Cognition Matrix
      </h1>

      {/* Heatband */}
      <div className="mb-10">
        <AiCognitionHeatband />
      </div>

      {/* Layers */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        {/* FIX: Wrapped component in a div to pass key prop correctly and resolve type error. */}
        {layers.map((l, i) => (
          <div key={i}><AiCognitionLayer layer={l} /></div>
        ))}
      </div>

      {/* Branches */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {/* FIX: Wrapped component in a div to pass key prop correctly and resolve type error. */}
        {branches.map((b, i) => (
          <div key={i}><AiCognitionBranch branch={b} /></div>
        ))}
      </div>

      {/* Tokens + Fragments */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <AiTokenTrail tokens={tokens} />
        <AiReasoningDepth depth={4} />
        <AiCognitiveIntensity value={72} />
      </div>

      {/* Memory Fragments */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* FIX: Wrapped component in a div to pass key prop correctly and resolve type error. */}
        {fragments.map((f, i) => (
          <div key={i}><AiMemoryFragment fragment={f} /></div>
        ))}
      </div>
    </div>
  );
}

import React from "react";
import AiCognitionNode from "../../../components/admin/ai/AiCognitionNode";
import AiCognitionChain from "../../../components/admin/ai/AiCognitionChain";
import AiHypothesisTile from "../../../components/admin/ai/AiHypothesisTile";
import AiReasonBlock from "../../../components/admin/ai/AiReasonBlock";
import AiConfidenceDrift from "../../../components/admin/ai/AiConfidenceDrift";
import AiThoughtTimeline from "../../../components/admin/ai/AiThoughtTimeline";

export default function AiCognitionGridPage() {

  const nodes = [
    { label: "Signal Ingested", desc: "Data received from external source." },
    { label: "Preprocessing", desc: "Noise reduction & normalization." },
    { label: "Cognitive Mapping", desc: "Building internal associations." },
    { label: "Inference Drafted", desc: "Constructing hypothesis." },
  ];

  const hypList = [
    { title: "User Intent: High-Engagement", desc: "Pattern resembles interest.", confidence: 78 },
    { title: "Operational Risk", desc: "Potential confusion detected.", confidence: 52 },
    { title: "Conversion Opportunity", desc: "High-value pathway forming.", confidence: 66 },
  ];

  const reasons = [
    { headline: "Reasoning Step #1", detail: "Detected pattern similarity." },
    { headline: "Reasoning Step #2", detail: "Confidence stabilized." },
    { headline: "Reasoning Step #3", detail: "Inference draft generated." },
  ];

  const timeline = [
    "Signal received.",
    "AI recognized interaction pattern.",
    "Mapped to cognitive pathway.",
    "Generated hypothesis set.",
    "Stabilized confidence levels.",
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold text-white mb-8">
        AI Cognition Grid
      </h1>

      <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-8 mb-10">
        {nodes.map((n, i) => (
          <div key={i}>
            <AiCognitionNode node={n} />
            {i < nodes.length - 1 && <AiCognitionChain />}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {hypList.map((h, i) => (
          <AiHypothesisTile key={i} hypo={h} />
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {reasons.map((r, i) => (
          <AiReasonBlock key={i} reason={r} />
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <AiConfidenceDrift value={64} />
        <AiThoughtTimeline events={timeline} />
      </div>
    </div>
  );
}

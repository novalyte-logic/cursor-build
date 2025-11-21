import React from "react";
import AiReflexNode from "../../../components/admin/ai/AiReflexNode";
import AiReflexPath from "../../../components/admin/ai/AiReflexPath";
import AiReflexCard from "../../../components/admin/ai/AiReflexCard";
import AiResponsePanel from "../../../components/admin/ai/AiResponsePanel";

export default function AiReflexEnginePage() {

  const nodes = [
    { label: "Stimulus Detected", description: "UI-only placeholder." },
    { label: "Signal Normalized", description: "Pre-processing step." },
    { label: "Priority Assessment", description: "Evaluates signal urgency." },
    { label: "Reflex Decision", description: "Determines automated reaction." },
  ];

  const reflexes = [
    {
      name: "Engagement Spike Reflex",
      description: "Triggered when user interaction sharply increases.",
      triggers: ["High Click Volume", "Rapid Page Switching", "Deep Scroll"]
    },
    {
      name: "Risk Detection Reflex",
      description: "Triggered by patterns that resemble churn or confusion.",
      triggers: ["Idle Time Rising", "Back-and-Forth Navigation", "Dropoff Points"]
    },
    {
      name: "Opportunity Surge Reflex",
      description: "Identifies high-intent behavior.",
      triggers: ["Product Comparison", "Wishlist Activity", "Repeat Visits"]
    }
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold text-white mb-6">
        AI Reflex Engine
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        <AiResponsePanel response="User activity detected — Engagement Spike Reflex activated." />
        <AiResponsePanel response="Analyzing behavior patterns — Risk detection initiated." />
        <AiResponsePanel response="Opportunity surge — recommended action queued." />
      </div>

      <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-8">
        <p className="text-white text-lg font-semibold mb-6">Reflex Pathway</p>

        {nodes.map((n, i) => (
          <div key={i}>
            <AiReflexNode node={n} />
            {i < nodes.length - 1 && <AiReflexPath />}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
        {reflexes.map((r, i) => (
          <AiReflexCard key={i} reflex={r} />
        ))}
      </div>
    </div>
  );
}
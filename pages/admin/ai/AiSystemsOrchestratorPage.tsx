import React from "react";
import AiOrchestratorCluster from "../../../components/admin/ai/AiOrchestratorCluster";
import AiOrchestratorHub from "../../../components/admin/ai/AiOrchestratorHub";
import AiOrchestratorPath from "../../../components/admin/ai/AiOrchestratorPath";
import AiSystemHeatStrip from "../../../components/admin/ai/AiSystemHeatStrip";
import AiSystemLoadBar from "../../../components/admin/ai/AiSystemLoadBar";
import AiSubsystemPill from "../../../components/admin/ai/AiSubsystemPill";

export default function AiSystemsOrchestratorPage() {

  const subsystems = [
    "Signal Engine",
    "Reasoning Layer",
    "Memory Core",
    "Emotion Synth",
    "Decision Engine",
    "Intent Router",
    "Anomaly Detector",
    "Prediction Engine"
  ];

  const clusters = [
    { title: "Cognitive Layer", items: ["Reasoning", "Abstraction", "Inference"] },
    { title: "Emotional Layer", items: ["Affective Drift", "Mood Patterns"] },
    { title: "Memory Layer", items: ["Recall", "Embeddings", "Fragments"] },
    { title: "Decision Layer", items: ["Prioritization", "Outcome Mapping"] },
    { title: "Routing Layer", items: ["Intent Routing", "Signal Direction"] },
  ];

  return (
    <div>
      <h1 className="text-3xl sm:text-4xl font-semibold text-white mb-6">
        AI Systems Orchestrator
      </h1>

      <div className="flex gap-3 flex-wrap mb-6">
        {subsystems.map((s, i) => (
          <AiSubsystemPill name={s} key={i} />
        ))}
      </div>

      <AiSystemLoadBar value={62} />

      <div className="my-8">
        <AiSystemHeatStrip />
      </div>

      <div className="flex justify-center my-10">
        <AiOrchestratorHub />
      </div>

      <AiOrchestratorPath />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-10">
        {/* FIX: Wrapped AiOrchestratorCluster in a div to pass the key prop correctly and resolve the type error. */}
        {clusters.map((c, i) => (
          <div key={i}>
            <AiOrchestratorCluster title={c.title} items={c.items} />
          </div>
        ))}
      </div>

      <AiOrchestratorPath />

      <p className="text-text-secondary text-xs mt-10">
        Placeholder architecture map. All data is simulated.
      </p>
    </div>
  );
}

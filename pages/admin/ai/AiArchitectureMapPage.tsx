import React from "react";
import AiArchitectureFlow from "../../../components/admin/ai/AiArchitectureFlow";

export default function AiArchitectureMapPage() {
  const layers = [
    {
      name: "Layer 1 — Signal Intake",
      modules: [
        { label: "Event Listener", description: "Captures every user or system event." },
        { label: "Vendor Data Intake", description: "Ingests vendor updates and pricing signals." },
      ],
    },
    {
      name: "Layer 2 — Normalization",
      modules: [
        { label: "Behavior Normalizer", description: "Transforms raw signals into standardized forms." },
        { label: "Noise Reduction", description: "Removes irrelevant or low-impact signals." },
      ],
    },
    {
      name: "Layer 3 — Cognitive Processing",
      modules: [
        { label: "Weight Engine", description: "Applies weights to interpret signal importance." },
        { label: "Affinity Calculator", description: "Determines semantic and behavioral relationships." },
      ],
    },
    {
      name: "Layer 4 — Intelligence Core",
      modules: [
        { label: "Decision Engine", description: "Derives system decisions based on weighted inputs." },
        { label: "Prediction Engine", description: "Forecasts user interest, trends, and risks." },
      ],
    },
    {
      name: "Layer 5 — Output Layer",
      modules: [
        { label: "Action Dispatcher", description: "Sends actions to UI, alerts, or analytics." },
        { label: "Recommendation Layer", description: "Generates product and vendor recommendations." },
      ],
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold text-white mb-6">
        AI Architecture Map
      </h1>

      <AiArchitectureFlow layers={layers} />
    </div>
  );
}

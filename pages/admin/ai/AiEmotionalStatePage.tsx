import React from 'react';
import AiEmotionGrid from "../../../components/admin/ai/AiEmotionGrid";
import AiStabilityMeter from "../../../components/admin/ai/AiStabilityMeter";
import AiConfidenceDial from "../../../components/admin/ai/AiConfidenceDial";

export default function AiEmotionalStatePage() {
  const emotions = [
    {
      label: "Alertness",
      description: "Measures system readiness.",
      state: "Elevated",
      color: "#4FC3F7", // Light Blue
    },
    {
      label: "Cognitive Load",
      description: "Indicates processing intensity.",
      state: "Moderate",
      color: "#9575CD", // Deep Purple
    },
    {
      label: "Predictive Confidence",
      description: "AI's belief in its predictions.",
      state: "High",
      color: "#81C784", // Green
    },
    {
      label: "Stability Index",
      description: "Emotional stability representation.",
      state: "Stable",
      color: "#4DB6AC", // Teal
    },
    {
      label: "Risk Sensitivity",
      description: "How cautious the AI is.",
      state: "Low",
      color: "#FFAB91", // Light Orange
    },
    {
      label: "Engagement State",
      description: "Learning & interaction intensity.",
      state: "Active",
      color: "#F06292", // Pink
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold text-white mb-6">
        AI Emotional State Matrix
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        <AiStabilityMeter value={82} />
        <AiConfidenceDial score={74} />
      </div>

      <AiEmotionGrid emotions={emotions} />
    </div>
  );
}

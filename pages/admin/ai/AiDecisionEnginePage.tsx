import React from 'react';
import AiDecisionTree from "../../../components/admin/ai/AiDecisionTree";
import AiScoreBreakdown from "../../../components/admin/ai/AiScoreBreakdown";
import AiReasonExplainer from "../../../components/admin/ai/AiReasonExplainer";

export default function AiDecisionEnginePage() {
  const steps = [
    "User profile evaluated (age, goals, symptoms)",
    "Priority scoring applied (wellness → hormonal → recovery)",
    "Top vendor tier matched",
    "Product category relevance ranked",
    "Final product selected based on interest + history"
  ];

  const factors = [
    { label: "User Profile Match", weight: 32 },
    { label: "Behavior Score", weight: 18 },
    { label: "Vendor Tier", weight: 22 },
    { label: "Product Popularity", weight: 14 },
    { label: "Interest Velocity", weight: 9 },
    { label: "AI Trend Signals", weight: 5 },
  ];

  const reasons = [
    "User searched similar products in past 48 hours",
    "Product matches high-engagement demographic (30-44)",
    "Vendor fulfillment reliability score was high",
    "Low return rate for this category",
    "AI predicts interest spike this week"
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold text-white mb-6">
        AI Decision Engine
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
        <AiDecisionTree steps={steps} />

        <AiScoreBreakdown factors={factors} />
      </div>

      <AiReasonExplainer reasons={reasons} />
    </div>
  );
}
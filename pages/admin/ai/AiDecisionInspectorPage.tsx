import React, { useState } from "react";
import AiDecisionCard from "../../../components/admin/ai/AiDecisionCard";
import AiDecisionSummary from "../../../components/admin/ai/AiDecisionSummary";
import AiReasonTree from "../../../components/admin/ai/AiReasonTree";

export default function AiDecisionInspectorPage() {
  const decisions = [
    {
      title: "Recommended Testosterone Panel",
      timestamp: "3:22 PM",
      summary: "AI determined high relevance for diagnostic screening based on user profile and behavior.",
      reasoning: [
        {
          label: "User Viewed HRT Products",
          description: "Browsing patterns indicate hormonal interest.",
          weight: 0.78,
        },
        {
          label: "Age + Risk Profile",
          description: "Demographic data increases likelihood of screening.",
          weight: 0.61,
        },
        {
          label: "Recent Search: Energy Fatigue",
          description: "Linked to hormonal imbalance patterns.",
          weight: 0.84,
        },
        {
          label: "Final Recommendation",
          description: "Highest weighted suggestion.",
          weight: 1.0,
        },
      ],
    },
    {
      title: "Flagged Vendor Supply Issue",
      timestamp: "1:45 PM",
      summary: "AI detected a potential supply chain anomaly for a key vendor.",
       reasoning: [
        {
          label: "Ingestion Delay",
          description: "Vendor data feed was delayed by 4 hours.",
          weight: 0.92,
        },
        {
          label: "Inventory Mismatch",
          description: "Reported stock levels inconsistent with sales velocity.",
          weight: 0.75,
        },
         {
          label: "Anomaly Alert",
          description: "Confidence score exceeded anomaly threshold.",
          weight: 1.0,
        },
      ],
    },
  ];

  const [selected, setSelected] = useState(null);

  return (
    <div>
      <h1 className="text-2xl font-semibold text-white mb-6">
        AI Decision Inspector
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-10">
        <div className="lg:col-span-1 space-y-4">
          <h2 className="text-lg font-semibold text-text-secondary px-2">Recent Decisions</h2>
          {decisions.map((d, i) => (
            <AiDecisionCard key={i} decision={d} onSelect={setSelected} />
          ))}
        </div>

        <div className="lg:col-span-3 space-y-6">
          <AiDecisionSummary summary={selected} />
          <AiReasonTree steps={selected?.reasoning || []} />
        </div>
      </div>
    </div>
  );
}
import React from 'react';
// FIX: Removed AppLayout wrapper as this component is rendered via an Outlet within AppLayout already.
// import { AppLayout } from "../../../layouts/AppLayout";
import AiInsightCard from "../../../components/admin/ai/AiInsightCard";
import AiPredictionCard from "../../../components/admin/ai/AiPredictionCard";
import AiActionCard from "../../../components/admin/ai/AiActionCard";
import AiRiskCard from "../../../components/admin/ai/AiRiskCard";

export default function AiIntelligenceHubPage() {
  const insights = [
    {
      title: "Supplement Demand Spike",
      timestamp: "Today, 10:08 AM",
      description: "Men aged 30–44 showed a 22% surge in interest for hormone-boosting supplements."
    },
    {
      title: "IV Therapy Queries Rising",
      timestamp: "Today, 9:17 AM",
      description: "Search interest for Recovery IV and NAD+ drips increased by 18% this morning."
    }
  ];

  const predictions = [
    {
      label: "Red Light Devices Trending Soon",
      horizon: "Next 7 Days",
      detail: "Current user behavior suggests a sharp increase in demand for recovery-related equipment."
    },
    {
      label: "HRT Vendors Growth Forecast",
      horizon: "Next 30 Days",
      detail: "Vendor engagement signals indicate a 33% onboarding growth potential."
    }
  ];

  const actions = [
    {
      label: "Boost Men’s Supplements Category",
      priority: "High",
      description: "AI suggests highlighting testosterone support and performance supplements on homepage."
    },
    {
      label: "Expand Vendor Partner Outreach",
      priority: "Medium",
      description: "AI recommends contacting top-performing clinics showing engagement spikes."
    }
  ];

  // FIX: Added 'as const' to ensure TypeScript infers the 'level' property as a literal type ('low' | 'medium' | 'high') instead of a generic string, matching the prop type of AiRiskCard.
  const risks = [
    {
      title: "Vendor Supply Delays",
      level: "medium",
      description: "AI detected inconsistent restock signals from 3 vendors."
    },
    {
      title: "User Drop-Off Alert",
      level: "high",
      description: "AI forecasts possible engagement drop in Men’s Diagnostics if category isn’t expanded."
    }
  ] as const;

  const riskLevelToPercentage = (level: "high" | "medium"): number => {
    if (level === "high") return 75;
    if (level === "medium") return 45;
    return 0;
  };

  return (
    <div>
        <h1 className="text-2xl font-semibold text-white mb-6">
            AI Intelligence Hub
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {insights.map((i, idx) => (
            <AiInsightCard key={idx} insight={i} />
            ))}
        </div>

        <h2 className="text-xl font-semibold text-white mb-4">Predictions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {predictions.map((p, idx) => (
            <AiPredictionCard key={idx} prediction={p} />
            ))}
        </div>

        <h2 className="text-xl font-semibold text-white mb-4">Recommended Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {actions.map((a, idx) => (
            <AiActionCard key={idx} action={a} />
            ))}
        </div>

        <h2 className="text-xl font-semibold text-white mb-4">Risk Signals</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* FIX: The AiRiskCard component expects `label` (string) and `risk` (number) props. This has been corrected to pass the correct props and values, resolving the type error. */}
            {risks.map((r, idx) => (
            <AiRiskCard key={idx} label={r.title} risk={riskLevelToPercentage(r.level)} />
            ))}
        </div>
    </div>
  );
}
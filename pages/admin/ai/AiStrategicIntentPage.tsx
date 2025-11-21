import React from 'react';
import AiIntentPillar from "../../../components/admin/ai/AiIntentPillar";
import AiIntentCard from "../../../components/admin/ai/AiIntentCard";
import AiIntentDelta from "../../../components/admin/ai/AiIntentDelta";
import AiIntentCompass from "../../../components/admin/ai/AiIntentCompass";

export default function AiStrategicIntentPage() {
  const pillars = [
    {
      label: "User Behavior Insight",
      description: "Understanding actions, motivations, and intent patterns."
    },
    {
      label: "Conversion Influence",
      description: "Identifying pathways that maximize conversion likelihood."
    },
    {
      label: "Clinical Optimization",
      description: "Supporting clinicians with prioritized intelligence."
    }
  ];

  const intents = [
    {
      name: "Boost Clinic Engagement",
      detail: "AI is prioritizing actions aimed at increasing user interaction.",
      weight: 78
    },
    {
      name: "Increase Vendor Performance",
      detail: "AI is tracking top-performing vendors for optimization.",
      weight: 65
    },
    {
      name: "Product Personalization",
      detail: "AI preparing individualized product recommendations.",
      weight: 84
    }
  ];

  return (
    <div>
      <h1 className="text-2xl sm:text-3xl font-semibold text-white mb-8">
        AI Strategic Intent Matrix
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {pillars.map((p, i) => (
          <AiIntentPillar key={i} pillar={p} />
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {intents.map((intent, idx) => (
          <AiIntentCard key={idx} intent={intent} />
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        <AiIntentCompass />

        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-semibold text-white">Intent Deltas</h3>
          <div className="flex flex-wrap gap-4">
            <AiIntentDelta value={+6} />
            <AiIntentDelta value={-3} />
            <AiIntentDelta value={+12} />
          </div>
        </div>
      </div>
    </div>
  );
}
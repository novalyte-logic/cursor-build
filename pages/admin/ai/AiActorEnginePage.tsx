import React from "react";
import AiActionCard from "../../../components/admin/ai/AiActionCard";
import AiActionLikelihood from "../../../components/admin/ai/AiActionLikelihood";
import AiPolicyWeight from "../../../components/admin/ai/AiPolicyWeight";
import AiRewardSignal from "../../../components/admin/ai/AiRewardSignal";
import AiOutcomePrediction from "../../../components/admin/ai/AiOutcomePrediction";
import AiActorFlowPath from "../../../components/admin/ai/AiActorFlowPath";
import AiReflexVsDeliberate from "../../../components/admin/ai/AiReflexVsDeliberate";

export default function AiActorEnginePage() {

  const actions = [
    { label: "Recommend Product", desc: "Trigger personalized product suggestion." },
    { label: "Analyze Vendor Fit", desc: "Evaluate compatibility with clinic profile." },
    { label: "Adjust Ranking", desc: "Modify item visibility weighting." },
  ];

  const outcomes = [
    { label: "High Engagement", detail: "User likely to interact with choice." },
    { label: "Low Risk", detail: "Minimal negative impact predicted." },
    { label: "Balanced Variation", detail: "Maintains diversity in suggestions." },
  ];

  return (
    <div>
      <h1 className="text-2xl sm:text-3xl font-semibold text-white mb-8">
        AI Actor Engine
      </h1>

      {/* Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {actions.map((a, i) => (
          <AiActionCard key={i} action={a} />
        ))}
      </div>

      {/* Likelihood + Policy + Reward */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <AiActionLikelihood value={78} />
        <AiPolicyWeight weight={0.62} />
        <AiRewardSignal score={0.91} />
      </div>

      {/* Flow */}
      <AiActorFlowPath />

      {/* Outcome Predictions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {outcomes.map((o, i) => (
          <AiOutcomePrediction key={i} outcome={o} />
        ))}
      </div>

      {/* Reflex vs Deliberate */}
      <AiReflexVsDeliberate reflex={35} deliberate={65} />
    </div>
  );
}

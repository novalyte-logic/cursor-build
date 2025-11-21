import React from 'react';
import AiSubsystemTile from "../../../components/admin/orchestration/AiSubsystemTile";
import AiSignalPathway from "../../../components/admin/orchestration/AiSignalPathway";
import AiReactivityMeter from "../../../components/admin/orchestration/AiReactivityMeter";
import AiFlowGraph from "../../../components/admin/orchestration/AiFlowGraph";
import AiPriorityWeight from "../../../components/admin/orchestration/AiPriorityWeight";
import AiLoadBalancerBar from "../../../components/admin/orchestration/AiLoadBalancerBar";
import AiDirectiveRouter from "../../../components/admin/orchestration/AiDirectiveRouter";
import AiBehaviorTuner from "../../../components/admin/orchestration/AiBehaviorTuner";

export default function AiOrchestrationHubPage() {

  const subsystems = [
    { name: "Recommendation Engine", status: "Active" },
    { name: "Market Insight Engine", status: "Stable" },
    { name: "Patient Analytics", status: "Active" },
    { name: "Signal Interpretation Node", status: "Idle" },
  ];

  const priorities = [
    { label: "Vendor Ranking", weight: "High" },
    { label: "Patient Outcomes", weight: "Medium" },
    { label: "Inventory Stability", weight: "Medium" },
    { label: "Trend Detection", weight: "Low" },
  ];

  return (
    <div className="p-8">
      <h1 className="text-white text-2xl font-semibold mb-6">AI Orchestration Hub</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {subsystems.map((s, i) => (
          <AiSubsystemTile key={i} name={s.name} status={s.status} />
        ))}
      </div>

      <AiSignalPathway />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <AiReactivityMeter level={67} />
        <AiLoadBalancerBar load={44} />
        <AiDirectiveRouter />
      </div>

      <div className="mt-8">
        <AiFlowGraph />
      </div>

      <div className="mt-8 bg-[#0F1014] border border-cold-steel rounded-xl p-6">
        <p className="text-white text-sm font-semibold mb-3">Priority Weights</p>
        {priorities.map((p, i) => (
          <AiPriorityWeight key={i} {...p} />
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
        <AiBehaviorTuner label="Exploration Tendency" value="0.73" />
        <AiBehaviorTuner label="Risk Sensitivity" value="0.29" />
        <AiBehaviorTuner label="Stability Bias" value="0.88" />
        <AiBehaviorTuner label="Signal Weight Shift" value="0.41" />
      </div>
    </div>
  );
}
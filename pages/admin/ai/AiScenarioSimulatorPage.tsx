import React from "react";
import AiScenarioInput from "../../../components/admin/ai/AiScenarioInput";
import AiScenarioProjection from "../../../components/admin/ai/AiScenarioProjection";
import AiOutcomePath from "../../../components/admin/ai/AiOutcomePath";
import AiScenarioCard from "../../../components/admin/ai/AiScenarioCard";
import AiVariableChip from "../../../components/admin/ai/AiVariableChip";
import AiScenarioGrid from "../../../components/admin/ai/AiScenarioGrid";
import AiImpactMeter from "../../../components/admin/ai/AiImpactMeter";
import AiScenarioTimeline from "../../../components/admin/ai/AiScenarioTimeline";

export default function AiScenarioSimulatorPage() {
  const paths = [
    { label: "Path A", detail: "User becomes high-engagement" },
    { label: "Path B", detail: "User trends toward churn" },
  ];

  const variables = ["User urgency", "Vendor trust", "Signal drift"];

  const timeline = [
    "Stimulus received",
    "Signal normalization complete",
    "Outcome branches analyzed",
    "Final projected outcome generated",
  ];

  const scenarios = [
    { title: "Scenario 1", summary: "User expresses interest in 2 products." },
    { title: "Scenario 2", summary: "User behavior indicates hesitancy." },
  ];

  return (
    <div>
      <h1 className="text-2xl sm:text-3xl font-semibold text-white mb-8">
        AI Scenario Simulator
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <AiScenarioInput />
        <AiScenarioProjection text="Projected outcome will appear here." />
        <AiImpactMeter value={64} />
      </div>

      <div className="flex gap-2 mb-10">
        {variables.map((v, i) => (
          <AiVariableChip label={v} key={i} />
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {paths.map((p, i) => (
          <AiOutcomePath key={i} path={p} />
        ))}
      </div>

      <div className="mb-10">
        <AiScenarioTimeline events={timeline} />
      </div>

      <AiScenarioGrid items={scenarios} />
    </div>
  );
}

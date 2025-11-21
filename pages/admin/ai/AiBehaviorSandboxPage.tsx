import React, { useState } from "react";
import AiScenarioCard from "../../../components/admin/ai/AiScenarioCard";
import AiSimulationPanel from "../../../components/admin/ai/AiSimulationPanel";
import AiStimulusInput from "../../../components/admin/ai/AiStimulusInput";
import AiResultBox from "../../../components/admin/ai/AiResultBox";

export default function AiBehaviorSandboxPage() {
  const scenarios = [
    {
      title: "User Browses Hormone Products",
      // FIX: Renamed 'description' to 'summary' for consistency with AiScenarioCard.
      summary: "Simulate how AI reacts when a user explores HRT-related items.",
    },
    {
      title: "Vendor Price Spike",
      // FIX: Renamed 'description' to 'summary'.
      summary: "Simulate AI’s behavior when vendor pricing changes.",
    },
    {
      title: "Sudden Trend Surge",
      // FIX: Renamed 'description' to 'summary'.
      summary: "Simulate how AI responds to a market trend spike.",
    },
  ];

  // FIX: Updated state type to use 'summary' instead of 'description'.
  const [selected, setSelected] = useState<{ title: string; summary: string } | null>(null);
  const [stimulus, setStimulus] = useState("");
  const [result, setResult] = useState("");

  const runSim = () => {
    if (!selected) return;
    const output = `Scenario: ${selected.title}\nStimulus: ${stimulus}\n\nAI Response: Placeholder output (no logic implemented).`;
    setResult(output);
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold text-white mb-6">
        AI Behavior Sandbox
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-10">
        <div className="lg:col-span-1 space-y-4">
          {scenarios.map((s, i) => (
            <AiScenarioCard key={i} scenario={s} onSelect={setSelected} />
          ))}
        </div>

        <div className="lg:col-span-3 space-y-6">
          <AiSimulationPanel scenario={selected} />
          <AiStimulusInput value={stimulus} onChange={setStimulus} />
          <button
            onClick={runSim}
            className="px-6 py-3 bg-electric-blue text-white rounded-lg font-semibold hover:bg-hover-blue transition-colors"
          >
            Run Simulation
          </button>
          <AiResultBox result={result} />
        </div>
      </div>
    </div>
  );
}
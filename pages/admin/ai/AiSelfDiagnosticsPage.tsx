import React from "react";
import AiSelfStatusTile from "../../../components/admin/ai/AiSelfStatusTile";
import AiSelfScoreCard from "../../../components/admin/ai/AiSelfScoreCard";
import AiDiagnosticBlock from "../../../components/admin/ai/AiDiagnosticBlock";
import AiDriftGraph from "../../../components/admin/ai/AiDriftGraph";
import AiRiskCard from "../../../components/admin/ai/AiRiskCard";
import AiCalibrationBar from "../../../components/admin/ai/AiCalibrationBar";
import AiSubsystemCard from "../../../components/admin/ai/AiSubsystemCard";
import AiSelfRadar from "../../../components/admin/ai/AiSelfRadar";
import AiSelfCheckItem from "../../../components/admin/ai/AiSelfCheckItem";

export default function AiSelfDiagnosticsPage() {

  const subsystems = [
    { name: "Signal Processor", status: "Nominal" },
    { name: "Behavior Engine", status: "Stable" },
    { name: "Memory Core", status: "Aligned" },
    { name: "Decision Engine", status: "Optimized" },
  ];

  const checklist = [
    { label: "Latency", status: "Low" },
    { label: "Behaviour Drift", status: "Minimal" },
    { label: "Reliability", status: "High" },
    { label: "Consistency", status: "Strong" },
  ];

  return (
    <div>
      <h1 className="text-3xl sm:text-4xl font-semibold text-white mb-6">
        AI Self Diagnostics Matrix
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <AiSelfStatusTile label="Cognitive Load" value="32%" />
        <AiSelfStatusTile label="Signal Health" value="91%" />
        <AiSelfStatusTile label="Response Integrity" value="88%" />
        <AiSelfStatusTile label="Stability Index" value="94%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        <AiSelfScoreCard title="Self-Audit Score" score="0.92" />
        <AiRiskCard label="Risk Index" risk={12} />
        <AiCalibrationBar value={78} />
      </div>

      <AiDriftGraph />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 my-10">
        {subsystems.map((s, i) => (
          <AiSubsystemCard key={i} name={s.name} status={s.status} />
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-10">
        <AiSelfRadar label="Core Stability" />
        <AiSelfRadar label="Predictive Fidelity" />
        <AiSelfRadar label="Behavioral Integrity" />
      </div>

      <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-5 mt-10">
        <p className="text-white text-sm font-semibold mb-3">
          System Checklist
        </p>
        {checklist.map((c, i) => (
          <AiSelfCheckItem key={i} label={c.label} status={c.status} />
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        <AiDiagnosticBlock
          title="Internal Notes"
          text="All systems are operating within optimal thresholds. No anomalies detected."
        />
        <AiDiagnosticBlock
          title="Stability Commentary"
          text="Minor drift patterns observed in non-critical pathways. Corrective calibration recommended."
        />
      </div>
    </div>
  );
}

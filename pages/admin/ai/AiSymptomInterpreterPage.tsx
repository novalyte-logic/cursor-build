import React, { useState } from "react";
import AiSymptomInput from "../../../components/admin/ai/AiSymptomInput";
import AiSeverityMeter from "../../../components/admin/ai/AiSeverityMeter";
import AiCorrelationRing from "../../../components/admin/ai/AiCorrelationRing";
import AiConditionCard from "../../../components/admin/ai/AiConditionCard";
import AiSimilarityCluster from "../../../components/admin/ai/AiSimilarityCluster";

export default function AiSymptomInterpreterPage() {
  const [symptoms, setSymptoms] = useState("");

  const conditions = [
    { name: "Low Testosterone", desc: "UI-only mock condition.", confidence: 82 },
    { name: "Adrenal Fatigue", desc: "UI-only mock condition.", confidence: 67 },
    { name: "Sleep Dysregulation", desc: "UI-only mock condition.", confidence: 54 },
  ];

  const cluster = [
    "Fatigue",
    "Low Mood",
    "Brain Fog",
    "Recovery Issues",
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold text-white mb-6">
        AI Symptom Interpreter
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
        <div className="lg:col-span-1">
            <AiSymptomInput symptoms={symptoms} setSymptoms={setSymptoms} />
        </div>
        <div className="lg:col-span-1">
            <AiSeverityMeter value={76} />
        </div>
        <div className="lg:col-span-1">
            <AiCorrelationRing percent={64} />
        </div>
        <div className="lg:col-span-1">
            <AiSimilarityCluster cluster={cluster} />
        </div>
      </div>

      <h2 className="text-xl font-semibold text-white mb-4">Potential Correlated Conditions</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {conditions.map((c, i) => (
          <AiConditionCard key={i} condition={c} />
        ))}
      </div>
    </div>
  );
}
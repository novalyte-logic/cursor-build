import React from 'react';
import AiAuditCard from "../../../components/admin/ai/AiAuditCard";
import AiBiasMeter from "../../../components/admin/ai/AiBiasMeter";
import AiDriftGraph from "../../../components/admin/ai/AiDriftGraph";
import AiReliabilityScore from "../../../components/admin/ai/AiReliabilityScore";

export default function AiSelfEvaluationPage() {
  const audits = [
    {
      title: "Fairness Test (Demographic)",
      status: "pass" as const,
      timestamp: "Today, 9:32 AM",
      description: "No demographic group shows scoring deviation beyond the 2% threshold."
    },
    {
      title: "Data Quality Review",
      status: "warn" as const,
      timestamp: "Yesterday, 6:12 PM",
      description: "Detected slight imbalance in recent user engagement batches from new cohorts."
    },
    {
      title: "Model Consistency Audit",
      status: "pass" as const,
      timestamp: "Yesterday, 11:48 AM",
      description: "No major deviations from baseline evaluation metrics after last retraining."
    }
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold text-white mb-6">
        AI Self-Evaluation Engine
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <AiReliabilityScore score={94} />
        <AiBiasMeter value={18} />
        <AiDriftGraph />
      </div>

      <h2 className="text-xl font-semibold text-white mb-4">
        Audit Reports
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {audits.map((a, i) => (
          <AiAuditCard key={i} audit={a} />
        ))}
      </div>
    </div>
  );
}

import React from 'react';
import AiAnomalyCard from "../../../components/admin/global/AiAnomalyCard";

export default function AiAnomaliesPage() {
  return (
    <div className="p-8">
      <h1 className="text-white text-xl font-semibold mb-6">Anomaly Center</h1>

      <AiAnomalyCard
        title="Spike: Cryotherapy Surge"
        detail="Demand increased 340% in 12 hours with no source correlation."
      />
      <AiAnomalyCard
        title="Signal Drift Detected"
        detail="Cognitive drift vector exceeded normal threshold."
      />
    </div>
  );
}

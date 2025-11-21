import React from 'react';
import AiFuturePathCard from "../../../components/admin/evolution/AiFuturePathCard";

export default function AiFuturePathsPage() {
  const futures = [
    { label: "Stable Cognitive Growth", probability: 78 },
    { label: "High-Insight Mode", probability: 64 },
    { label: "Anomaly Surge Cycle", probability: 31 }
  ];

  return (
    <div className="p-8">
      <h1 className="text-white text-2xl font-semibold mb-6">Predictive Futures</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {futures.map((f, i) => (
          <AiFuturePathCard key={i} {...f} />
        ))}
      </div>
    </div>
  );
}

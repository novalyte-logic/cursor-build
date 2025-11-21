import React from 'react';
import AiTimelineEvent from "../../../components/admin/memory/AiTimelineEvent";

export default function AiMemoryTimelinePage() {
  const timeline = [
    { title: "New Vendor Cluster Added", detail: "AI detected linked vendor behaviors based on shipping logistics." },
    { title: "Market Spike Memory Stored", detail: "Memory added for Cryotherapy demand surge in the Western region." },
    { title: "Prediction Node Updated", detail: "AI upgraded price-fit models for regenerative devices." },
    { title: "User Behavior Pattern Identified", detail: "High-correlation pattern between supplement views and diagnostic tool purchases." },
    { title: "Risk Threshold Adjusted", detail: "AI lowered the risk tolerance for vendors with inconsistent stock levels." }
  ];

  return (
    <div className="p-8">
      <h1 className="text-white text-2xl font-semibold mb-6">AI Memory Timeline</h1>
      <div className="space-y-4">
        {timeline.map((t, i) => (
          <AiTimelineEvent key={i} {...t} />
        ))}
      </div>
    </div>
  );
}

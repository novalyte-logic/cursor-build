import React from 'react';
import AiMemoryGridTile from "../../../components/admin/memory/AiMemoryGridTile";

export default function AiMemoryGridPage() {
  const memories = [
    { label: "Men’s Recovery Trend", strength: 94, decay: 8 },
    { label: "Vendor Supply Pattern", strength: 82, decay: 12 },
    { label: "Cryo Demand Spike", strength: 89, decay: 6 },
    { label: "Hormone Therapy Usage", strength: 77, decay: 14 },
    { label: "Supplement Cross-interest", strength: 68, decay: 21 },
    { label: "Diagnostic Tool Adoption", strength: 91, decay: 5 },
  ];

  return (
    <div className="p-8">
      <h1 className="text-white text-2xl font-semibold mb-6">AI Memory Grid</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {memories.map((m, i) => (
          <AiMemoryGridTile key={i} memory={m} />
        ))}
      </div>
    </div>
  );
}

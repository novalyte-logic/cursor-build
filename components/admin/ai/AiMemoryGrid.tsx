import React from 'react';
import AiMemoryTile from "./AiMemoryTile";

export default function AiMemoryGrid({ memories }: { memories: { label: string, type: string, weight: number }[] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {memories.map((m, i) => (
        <AiMemoryTile key={i} memory={m} />
      ))}
    </div>
  );
}

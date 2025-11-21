import React from 'react';

export default function AiMemoryDetail({ memory }: { memory: { label: string; type: string; duration: string; description: string } }) {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-6">
      <p className="text-white text-lg font-semibold">{memory.label}</p>

      <p className="text-text-secondary text-sm mt-2">
        Type: {memory.type}
      </p>
      <p className="text-text-secondary text-sm">
        Duration: {memory.duration}
      </p>

      <p className="text-white text-sm mt-4">{memory.description}</p>
    </div>
  );
}
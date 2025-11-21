import React from 'react';

export default function AiMemoryHeatmap({ matrix }: { matrix: number[] }) {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-6">
      <p className="text-white font-medium mb-4">Memory Activity Heatmap</p>

      <div className="grid grid-cols-8 gap-1">
        {matrix.map((v, i) => (
          <div
            key={i}
            className="w-6 h-6 rounded-sm"
            style={{
              backgroundColor: `rgba(0, 128, 255, ${v / 100})`,
            }}
          ></div>
        ))}
      </div>
    </div>
  );
}

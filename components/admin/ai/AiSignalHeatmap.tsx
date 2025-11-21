import React from 'react';

export default function AiSignalHeatmap({ title }: { title: string }) {
  const cells = Array.from({ length: 48 }, (_, i) => ({
    id: i,
    intensity: Math.floor(Math.random() * 4),
  }));

  const colors: { [key: number]: string } = {
    0: "bg-[#1A1B20]",
    1: "bg-electric-blue/20",
    2: "bg-electric-blue/40",
    3: "bg-electric-blue/70",
  };

  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-5 w-full">
      <h3 className="text-text-secondary text-sm mb-3">{title}</h3>
      <div className="grid grid-cols-12 gap-1">
        {cells.map((c) => (
          <div
            key={c.id}
            className={`h-3 w-full rounded ${colors[c.intensity]}`}
          ></div>
        ))}
      </div>
    </div>
  );
}
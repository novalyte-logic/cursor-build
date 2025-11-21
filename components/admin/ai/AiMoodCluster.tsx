import React from 'react';

export default function AiMoodCluster({ cluster }: { cluster: { title: string; items: string[]; } }) {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-5">
      <p className="text-white font-medium text-sm mb-3">{cluster.title}</p>
      <ul className="space-y-2">
        {cluster.items.map((i, idx) => (
          <li key={idx} className="text-text-secondary text-xs bg-[#1A1B20] p-2 rounded-md border border-cold-steel">
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

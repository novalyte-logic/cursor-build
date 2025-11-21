import React from 'react';

export default function AiGlobalStatusPanel({ statuses }: { statuses: { name: string; state: 'Optimal' | 'Degraded' | 'Critical'; }[] }) {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-6">
      <p className="text-white font-medium mb-4">Global AI System Status</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {statuses.map((s, i) => (
          <div
            key={i}
            className="bg-[#0F1014] p-4 rounded-lg border border-cold-steel"
          >
            <p className="text-white text-sm font-semibold">{s.name}</p>
            <p
              className={`text-xs mt-2 font-semibold ${
                s.state === "Optimal"
                  ? "text-green-400"
                  : s.state === "Degraded"
                  ? "text-yellow-400"
                  : "text-red-400"
              }`}
            >
              {s.state}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

import React from 'react';

export default function AiSimulationPanel({ scenario }: { scenario: { title: string; summary: string } | null }) {
  if (!scenario)
    return (
      <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-6 text-center text-text-secondary">
        Select a scenario to begin simulation.
      </div>
    );

  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-6">
      <p className="text-white text-lg font-semibold mb-2">{scenario.title}</p>
      <p className="text-text-secondary text-sm mb-4">
        {scenario.summary}
      </p>
    </div>
  );
}

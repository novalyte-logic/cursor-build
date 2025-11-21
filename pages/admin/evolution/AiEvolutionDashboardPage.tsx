import React from 'react';
import AiEvolutionPhaseCard from "../../../components/admin/evolution/AiEvolutionPhaseCard";
import AiGrowthVelocityBar from "../../../components/admin/evolution/AiGrowthVelocityBar";
import AiTimeCycleCard from "../../../components/admin/evolution/AiTimeCycleCard";

export default function AiEvolutionDashboardPage() {
  const phases = [
    { phase: 1, intensity: 22 },
    { phase: 2, intensity: 45 },
    { phase: 3, intensity: 58 },
    { phase: 4, intensity: 71 },
    { phase: 5, intensity: 85 }
  ];

  return (
    <div className="p-8">
      <h1 className="text-white text-2xl font-semibold mb-6">
        AI Evolution Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {phases.map((p, i) => (
          <AiEvolutionPhaseCard key={i} {...p} />
        ))}
      </div>

      <div className="mt-8">
        <AiGrowthVelocityBar velocity="1.48x increase this cycle" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <AiTimeCycleCard
          title="Past State"
          description="High anomaly loads with moderate reasoning depth."
        />
        <AiTimeCycleCard
          title="Present State"
          description="Stable cognitive temperature, strong insight formation."
        />
        <AiTimeCycleCard
          title="Projected Future"
          description="Higher confidence predictions and reduced drift."
        />
      </div>
    </div>
  );
}

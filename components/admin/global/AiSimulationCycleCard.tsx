import React from 'react';

interface AiSimulationCycleCardProps {
  cycle: number;
}

const AiSimulationCycleCard: React.FC<AiSimulationCycleCardProps> = ({ cycle }) => {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-5">
      <p className="text-white text-sm font-semibold mb-1">Simulation Cycle</p>
      <p className="text-electric-blue text-xl font-bold">#{cycle}</p>
    </div>
  );
};

export default AiSimulationCycleCard;

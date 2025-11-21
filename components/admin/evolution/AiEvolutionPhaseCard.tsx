import React from 'react';

interface AiEvolutionPhaseCardProps {
  phase: number;
  intensity: number;
}

const AiEvolutionPhaseCard: React.FC<AiEvolutionPhaseCardProps> = ({ phase, intensity }) => {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-4">
      <p className="text-white text-xs font-semibold">Evolution Phase {phase}</p>
      <div className="w-full bg-[#1A1B20] h-2 rounded-full mt-2">
        <div
          className="h-full bg-electric-blue rounded-full"
          style={{ width: intensity + "%" }}
        ></div>
      </div>
    </div>
  );
};

export default AiEvolutionPhaseCard;

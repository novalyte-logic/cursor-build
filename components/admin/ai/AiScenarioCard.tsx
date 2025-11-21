import React from 'react';

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiScenarioCardProps {
  scenario: { title: string; summary: string; };
  onSelect: (event: any) => void;
}

const AiScenarioCard: React.FC<AiScenarioCardProps> = ({ scenario, onSelect }) => {
  return (
    <div
      className="bg-[#0F1014] border border-cold-steel rounded-xl p-5 cursor-pointer hover:bg-[#111217] transition"
      onClick={() => onSelect(scenario)}
    >
      <p className="text-white text-sm font-semibold">{scenario.title}</p>
      <p className="text-text-secondary text-xs mt-2">{scenario.summary}</p>
    </div>
  );
}

export default AiScenarioCard;

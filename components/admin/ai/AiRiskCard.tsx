import React from 'react';

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiRiskCardProps {
  label: string;
  risk: number;
}

const AiRiskCard: React.FC<AiRiskCardProps> = ({ label, risk }) => {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-5">
      <p className="text-white text-sm font-semibold">{label}</p>
      <p className="text-electric-blue text-2xl font-bold mt-2">{risk}%</p>
    </div>
  );
}

export default AiRiskCard;

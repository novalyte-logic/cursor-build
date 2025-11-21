import React from 'react';

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiIntentPillarProps {
  pillar: { label: string; description: string; };
}

const AiIntentPillar: React.FC<AiIntentPillarProps> = ({ pillar }) => {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-5">
      <p className="text-white font-semibold">{pillar.label}</p>
      <p className="text-text-secondary text-xs mt-2 leading-snug">
        {pillar.description}
      </p>
    </div>
  );
}

export default AiIntentPillar;

import React from 'react';
import AiIntentBar from "./AiIntentBar";

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiIntentCardProps {
  intent: { name: string; detail: string; weight: number; };
}

const AiIntentCard: React.FC<AiIntentCardProps> = ({ intent }) => {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-6">
      <p className="text-white font-semibold">{intent.name}</p>
      <p className="text-text-secondary text-xs mt-2 leading-snug">
        {intent.detail}
      </p>

      <div className="mt-4">
        <AiIntentBar value={intent.weight} />
      </div>

      <p className="text-electric-blue text-xs mt-2">
        Strategic Weight: {intent.weight}%
      </p>
    </div>
  );
}

export default AiIntentCard;

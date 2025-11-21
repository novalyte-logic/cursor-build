import React from 'react';
import AiTriggerTag from "./AiTriggerTag";

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiReflexCardProps {
  reflex: { name: string; description: string; triggers: string[] };
}

const AiReflexCard: React.FC<AiReflexCardProps> = ({ reflex }) => {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-5">
      <p className="text-white font-semibold">{reflex.name}</p>
      <p className="text-text-secondary text-xs mt-1">{reflex.description}</p>

      <div className="flex flex-wrap gap-1 mt-3">
        {reflex.triggers.map((t, i) => (
          <AiTriggerTag key={i} label={t} />
        ))}
      </div>
    </div>
  );
}

export default AiReflexCard;

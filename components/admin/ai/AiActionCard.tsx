import React from 'react';

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiActionCardProps {
  action: { label: string; desc?: string; description?: string; priority?: string; }
}

// Merged to support both AiIntelligenceHubPage and AiActorEnginePage
const AiActionCard: React.FC<AiActionCardProps> = ({ action }) => {
  const description = action.description || action.desc;

  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-4">
      <p className="text-white text-sm font-semibold">{action.label}</p>
      {description && <p className="text-text-secondary text-xs mt-1">{description}</p>}
      {action.priority && <p className="text-text-secondary text-xs mt-1">Priority: {action.priority}</p>}
    </div>
  );
}

export default AiActionCard;

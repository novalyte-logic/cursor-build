import React from 'react';

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiHypothesisTileProps {
  hypo: { title: string; desc: string; confidence: number };
}

const AiHypothesisTile: React.FC<AiHypothesisTileProps> = ({ hypo }) => {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-5">
      <p className="text-white font-semibold">{hypo.title}</p>
      <p className="text-text-secondary text-xs mt-1">{hypo.desc}</p>
      <p className="text-electric-blue text-xs mt-3">Confidence: {hypo.confidence}%</p>
    </div>
  );
}

export default AiHypothesisTile;

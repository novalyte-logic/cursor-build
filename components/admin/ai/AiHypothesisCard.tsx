import React from 'react';
import AiConfidenceChip from "./AiConfidenceChip";

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiHypothesisCardProps {
  hypothesis: { title: string; detail: string; confidence: number; };
}

const AiHypothesisCard: React.FC<AiHypothesisCardProps> = ({ hypothesis }) => {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-5">
      <p className="text-white font-medium">{hypothesis.title}</p>
      <p className="text-text-secondary text-xs mt-2">{hypothesis.detail}</p>
      <div className="mt-3">
        <AiConfidenceChip value={hypothesis.confidence} />
      </div>
    </div>
  );
}

export default AiHypothesisCard;

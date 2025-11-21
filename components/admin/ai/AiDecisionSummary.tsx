import React from 'react';

export default function AiDecisionSummary({ summary }: { summary: any | null }) {
  if (!summary)
    return (
      <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-6 text-text-secondary text-sm">
        Select a decision to view details.
      </div>
    );

  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-6">
      <p className="text-white text-lg font-semibold">{summary.title}</p>
      <p className="text-text-secondary text-sm mt-2">{summary.summary}</p>
    </div>
  );
}

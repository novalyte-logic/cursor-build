import React from 'react';

export default function InsightBlurb({ text }: { text: string }) {
  return (
    <div className="bg-[#0F1014] border-l-4 border-electric-blue p-4 rounded-r-lg">
      <p className="text-text-secondary text-xs leading-relaxed">
        <span className="font-bold text-electric-blue">AI Insight:</span> {text}
      </p>
    </div>
  );
}
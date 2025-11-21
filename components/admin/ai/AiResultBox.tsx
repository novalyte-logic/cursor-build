import React from 'react';

export default function AiResultBox({ result }: { result: string }) {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-6">
      <p className="text-white text-lg font-medium mb-3">AI Output</p>
      <p className="text-text-secondary text-sm whitespace-pre-line">
        {result || "Run simulation to see response."}
      </p>
    </div>
  );
}
import React from 'react';

export default function AiResponsePanel({ response }: { response: string }) {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-6">
      <p className="text-white font-medium mb-3">AI Reflex Response</p>
      <p className="text-electric-blue text-sm">{response}</p>
    </div>
  );
}
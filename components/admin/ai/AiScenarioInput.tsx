import React from 'react';

export default function AiScenarioInput() {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-5">
      <p className="text-white text-sm font-semibold mb-2">Scenario Prompt</p>
      <textarea
        placeholder="Describe a hypothetical situation..."
        className="w-full bg-[#1A1B20] text-white text-xs p-3 rounded-lg border border-cold-steel h-28 resize-none focus:outline-none"
      ></textarea>
    </div>
  );
}

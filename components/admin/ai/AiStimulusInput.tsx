import React from 'react';

export default function AiStimulusInput({ value, onChange }: { value: string, onChange: (value: string) => void }) {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-5">
      <p className="text-white font-medium mb-3">Stimulus Input</p>
      <textarea
        className="w-full bg-[#0E0F12] border border-cold-steel rounded-lg p-3 text-white text-sm"
        rows={5}
        placeholder="Describe an event, user action, or scenario…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
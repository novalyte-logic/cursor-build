import React from 'react';

export default function AiSymptomInput({ symptoms, setSymptoms }: { symptoms: string, setSymptoms: (value: string) => void }) {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-6">
      <p className="text-white font-medium mb-3">Symptom Input (UI Only)</p>

      <input
        className="w-full p-3 rounded-lg bg-[#1A1B20] text-white text-sm border border-cold-steel"
        placeholder="Enter symptom (UI only)"
        value={symptoms}
        onChange={(e) => setSymptoms(e.target.value)}
      />
    </div>
  );
}
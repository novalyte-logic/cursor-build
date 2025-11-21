import React from 'react';
import AiWaveform from "../../../components/admin/evolution/AiWaveform";
import AiDriftCluster from "../../../components/admin/evolution/AiDriftCluster";

export default function AiEvolutionWavePage() {
  return (
    <div className="p-8">
      <h1 className="text-white text-2xl font-semibold mb-6">Evolution Waves</h1>

      <AiWaveform />

      <div className="relative h-80 mt-10 bg-[#0F1014] border border-cold-steel rounded-xl overflow-hidden">
        <div className="absolute top-20 left-28">
          <AiDriftCluster size={140} />
        </div>

        <div className="absolute bottom-10 right-28">
          <AiDriftCluster size={220} />
        </div>

        <div className="absolute top-52 right-8">
          <AiDriftCluster size={90} />
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import AiGravityWell from "../../../components/admin/constellation/AiGravityWell";

export default function GravityWellPage() {
  return (
    <div className="p-8">
      <h1 className="text-white text-2xl font-semibold mb-6">Gravity Wells</h1>

      <div className="bg-[#0F1014] rounded-xl border border-cold-steel h-[600px] relative overflow-hidden">
         <p className="absolute top-4 left-4 text-xs text-text-secondary">Simulated areas of high conceptual density</p>
        <div className="absolute top-32 left-20">
          <AiGravityWell intensity={180} />
        </div>

        <div className="absolute bottom-24 right-36">
          <AiGravityWell intensity={260} />
        </div>

        <div className="absolute top-60 right-10">
          <AiGravityWell intensity={120} />
        </div>
      </div>
    </div>
  );
}
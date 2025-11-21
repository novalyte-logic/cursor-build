import React from 'react';
import AiGlobalMetricTile from "../../../components/admin/global/AiGlobalMetricTile";
import AiDriftVectorBar from "../../../components/admin/global/AiDriftVectorBar";
import AiSystemCheckTile from "../../../components/admin/global/AiSystemCheckTile";

export default function AiCognitiveStatusPage() {
  return (
    <div className="p-8">
      <h1 className="text-white text-2xl font-semibold mb-6">AI Cognitive Status</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
        <AiGlobalMetricTile label="Inference Speed" value="112ms" />
        <AiGlobalMetricTile label="Hypothesis Branching" value="1,204" />
        <AiGlobalMetricTile label="Memory Recall" value="98.7%" />
        <AiGlobalMetricTile label="Pattern Recognition" value="96.2%" />
      </div>
      
      <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-6 mb-8">
          <AiDriftVectorBar drift={18} />
      </div>

      <h2 className="text-white text-xl font-semibold mb-4">Quality Indicators</h2>
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <AiSystemCheckTile label="Prediction Quality" status="High" />
        <AiSystemCheckTile label="Reasoning Coherence" status="Strong" />
        <AiSystemCheckTile label="Signal Interpretation" status="Optimal" />
      </div>
    </div>
  );
}

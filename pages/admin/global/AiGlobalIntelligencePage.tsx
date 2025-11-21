import React from 'react';
import AiGlobalMetricTile from "../../../components/admin/global/AiGlobalMetricTile";
import AiDriftVectorBar from "../../../components/admin/global/AiDriftVectorBar";
import AiPolarityMeter from "../../../components/admin/global/AiPolarityMeter";
import AiSimulationCycleCard from "../../../components/admin/global/AiSimulationCycleCard";

export default function AiGlobalIntelligencePage() {
  return (
    <div className="p-8">
      <h1 className="text-white text-2xl font-semibold mb-6">AI Global Intelligence</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
        <AiGlobalMetricTile label="Certainty" value="92%" />
        <AiGlobalMetricTile label="Cognitive Load" value="46%" />
        <AiGlobalMetricTile label="Stability" value="88%" />
        <AiGlobalMetricTile label="Signal Quality" value="95%" />
      </div>

      <AiDriftVectorBar drift={23} />
      <AiPolarityMeter score={57} />

      <div className="mt-8">
        <AiSimulationCycleCard cycle={304} />
      </div>
    </div>
  );
}

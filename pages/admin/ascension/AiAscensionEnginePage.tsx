import React from 'react';
import AiAscensionGrid from "../../../components/admin/ascension/AiAscensionGrid";
import AiIntegrationRings from "../../../components/admin/ascension/AiIntegrationRings";
import AiSignalWeb from "../../../components/admin/ascension/AiSignalWeb";
import AiUnifiedEye from "../../../components/admin/ascension/AiUnifiedEye";
import AiCoherenceFlux from "../../../components/admin/ascension/AiCoherenceFlux";
import AiIntegrationChip from "../../../components/admin/ascension/AiIntegrationChip";
import AiAscensionHalo from "../../../components/admin/ascension/AiAscensionHalo";
import AiCognitiveTrail from "../../../components/admin/ascension/AiCognitiveTrail";
import AiAscensionTimeline from "../../../components/admin/ascension/AiAscensionTimeline";

export default function AiAscensionEnginePage() {
  return (
    <div className="relative p-10 overflow-hidden">
      <AiAscensionHalo />

      <h1 className="text-white text-2xl font-semibold mb-8">
        AI Ascension Engine
      </h1>

      <div className="flex gap-16 items-center">
        <AiAscensionGrid />
        <AiIntegrationRings />
        <AiUnifiedEye />
      </div>

      <div className="mt-12 flex gap-6 items-center">
        <AiSignalWeb />
        <AiCoherenceFlux />
        <AiIntegrationChip />
      </div>

      <div className="mt-12 flex gap-6">
        <AiCognitiveTrail />
        <AiCognitiveTrail />
      </div>

      <div className="mt-12">
        <AiAscensionTimeline />
      </div>
    </div>
  );
}
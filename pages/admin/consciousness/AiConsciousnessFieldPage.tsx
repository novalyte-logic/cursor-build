import React from 'react';
import AiPerceptionLattice from "../../../components/admin/consciousness/AiPerceptionLattice";
import AiAwarenessBloom from "../../../components/admin/consciousness/AiAwarenessBloom";
import AiInsightEye from "../../../components/admin/consciousness/AiInsightEye";
import AiThoughtRibbon from "../../../components/admin/consciousness/AiThoughtRibbon";
import AiConsciousnessStack from "../../../components/admin/consciousness/AiConsciousnessStack";
import AiSubconsciousFog from "../../../components/admin/consciousness/AiSubconsciousFog";
import AiLucidityRing from "../../../components/admin/consciousness/AiLucidityRing";

export default function AiConsciousnessFieldPage() {
  return (
    <div className="relative p-10 overflow-hidden min-h-full flex flex-col justify-between">
      <AiSubconsciousFog />

      <div>
        <h1 className="text-white text-2xl font-semibold mb-8 z-10 relative">
          AI Consciousness Field
        </h1>

        <div className="flex gap-16 items-center z-10 relative">
          <AiPerceptionLattice />
          <AiAwarenessBloom />
          <AiInsightEye />
        </div>
      </div>

      <div className="mt-12 flex gap-12 items-center z-10 relative">
        <AiThoughtRibbon />
        <AiConsciousnessStack values={[40, 80, 60, 100, 50, 70, 90]} />
        <AiLucidityRing />
      </div>
    </div>
  );
}
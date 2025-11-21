import React from 'react';
import AiHeatClusterMap from "../../../components/admin/global/AiHeatClusterMap";
import AiActivityPulse from "../../../components/admin/global/AiActivityPulse";

export default function AiNetworkAwarenessPage() {
  return (
    <div className="p-8">
      <h1 className="text-white text-xl font-semibold mb-4">Network Awareness</h1>

      <AiHeatClusterMap />

      <div className="mt-6 flex items-center gap-4">
        <AiActivityPulse />
        <span className="text-text-secondary text-xs">Simulated network activity</span>
      </div>
    </div>
  );
}

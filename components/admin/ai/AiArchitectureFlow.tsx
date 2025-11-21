import React from 'react';
import AiLayerBlock from "./AiLayerBlock";
import AiConnectorBar from "./AiConnectorBar";

export default function AiArchitectureFlow({ layers }: { layers: { name: string; modules: { label: string; description: string; }[] }[] }) {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-8">
      <p className="text-white text-lg font-semibold mb-6">
        Intelligence Architecture
      </p>

      {layers.map((layer, i) => (
        <div key={i}>
          <AiLayerBlock layer={layer} />
          {i < layers.length - 1 && <AiConnectorBar />}
        </div>
      ))}
    </div>
  );
}
import React from 'react';
import AiModuleCard from "./AiModuleCard";

export default function AiLayerBlock({ layer }: { layer: { name: string; modules: { label: string; description: string; }[] } }) {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-6">
      <p className="text-white font-medium mb-4">{layer.name}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {layer.modules.map((mod, i) => (
          <AiModuleCard key={i} module={mod} />
        ))}
      </div>
    </div>
  );
}
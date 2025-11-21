import React from 'react';

interface AiCognitionLayerProps {
  layer: { label: string; desc: string };
}

export default function AiCognitionLayer({ layer }: AiCognitionLayerProps) {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-5">
      <p className="text-white text-sm font-semibold">{layer.label}</p>
      <p className="text-text-secondary text-xs mt-1">{layer.desc}</p>
    </div>
  );
}

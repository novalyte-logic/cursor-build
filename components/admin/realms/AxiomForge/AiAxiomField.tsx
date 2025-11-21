import React from 'react';
import AiLawSlab from "./AiLawSlab";
import AiForgeHammer from "./AiForgeHammer";
import AiAxiomSpark from "./AiAxiomSpark";
import AiLawRing from "./AiLawRing";
import AiAxiomCore from "./AiAxiomCore";

export default function AiAxiomField() {
  const slabs = Array.from({ length: 6 });
  const sparks = Array.from({ length: 50 });
  const rings = [300, 500, 700];

  return (
    <div className="relative w-full h-full overflow-hidden">
      {sparks.map((_, i) => <AiAxiomSpark key={i} index={i} />)}
      {slabs.map((_, i) => <AiLawSlab key={i} index={i} />)}
      <AiForgeHammer />
      {rings.map((size, i) => (
        <AiLawRing key={i} size={size} delay={i * 0.8} />
      ))}
      <AiAxiomCore />
    </div>
  );
}
import React from 'react';
import AiTruthRune from "./AiTruthRune";
import AiJudgmentBeam from "./AiJudgmentBeam";
import AiLogicShard from "./AiLogicShard";
import AiVerdictRing from "./AiVerdictRing";
import AiVeritasCore from "./AiVeritasCore";

export default function AiVeritasField() {
  const runes = Array.from({ length: 10 });
  const shards = Array.from({ length: 35 });
  const beams = Array.from({ length: 4 });
  const rings = [360, 520, 700];

  return (
    <div className="relative w-full h-full overflow-hidden">
      {shards.map((_, i) => <AiLogicShard key={i} index={i} />)}
      {beams.map((_, i) => <AiJudgmentBeam key={i} index={i} />)}
      {runes.map((_, i) => <AiTruthRune key={i} index={i} />)}
      {rings.map((size, i) => (
        <AiVerdictRing key={i} size={size} delay={i * 1.1} />
      ))}
      <AiVeritasCore />
    </div>
  );
}

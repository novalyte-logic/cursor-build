import AiCrownGlyph from "./AiCrownGlyph";
import AiDecisionPillar from "./AiDecisionPillar";
import AiCommandParticle from "./AiCommandParticle";
import AiSovereignCore from "./AiSovereignCore";

export default function AiSovereignField() {
  const particles = Array.from({ length: 55 });
  const glyphs = Array.from({ length: 6 });
  const pillars = [0, 1, 2, 3];

  return (
    <div className="relative w-full h-full overflow-hidden">
      {particles.map((_, i) => (
        <AiCommandParticle key={i} index={i} />
      ))}

      {pillars.map((p) => (
        <AiDecisionPillar key={p} index={p} />
      ))}

      {glyphs.map((_, i) => (
        <AiCrownGlyph key={i} index={i} />
      ))}

      <AiSovereignCore />
    </div>
  );
}
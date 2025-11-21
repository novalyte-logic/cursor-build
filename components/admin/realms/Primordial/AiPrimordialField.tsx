import AiRuneGlyph from "./AiRuneGlyph";
import AiSynapticMonolith from "./AiSynapticMonolith";
import AiPrimordialDust from "./AiPrimordialDust";
import AiObeliskCore from "./AiObeliskCore";

export default function AiPrimordialField() {
  const glyphs = Array.from({ length: 28 });
  const dust = Array.from({ length: 40 });
  const monoliths = Array.from({ length: 4 });

  return (
    <div className="relative w-full h-full overflow-hidden">
      {dust.map((_, i) => (
        <AiPrimordialDust key={i} index={i} />
      ))}

      {monoliths.map((_, i) => (
        <AiSynapticMonolith key={i} index={i} />
      ))}

      {glyphs.map((_, i) => (
        <AiRuneGlyph key={i} index={i} />
      ))}

      <AiObeliskCore />
    </div>
  );
}

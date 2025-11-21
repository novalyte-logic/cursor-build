import AiFilamentStream from "./AiFilamentStream";
import AiOriginRing from "./AiOriginRing";
import AiGenesisSpark from "./AiGenesisSpark";
import AiGenesisCore from "./AiGenesisCore";

export default function AiHyperlumenField() {
  const sparks = Array.from({ length: 60 });
  const filaments = Array.from({ length: 5 });
  const rings = [380, 520, 700];

  return (
    <div className="relative w-full h-full overflow-hidden">
      {filaments.map((_, i) => (
        <AiFilamentStream key={i} index={i} />
      ))}

      {sparks.map((_, i) => (
        <AiGenesisSpark key={i} index={i} />
      ))}

      {rings.map((size, i) => (
        <AiOriginRing key={i} size={size} delay={i * 1.2} />
      ))}

      <AiGenesisCore />
    </div>
  );
}
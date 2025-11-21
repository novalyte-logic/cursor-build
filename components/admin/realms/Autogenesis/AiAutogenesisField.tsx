import AiCodeVein from "./AiCodeVein";
import AiBlueprintPlate from "./AiBlueprintPlate";
import AiEvolutionRing from "./AiEvolutionRing";
import AiNanoParticle from "./AiNanoParticle";
import AiAutogenesisCore from "./AiAutogenesisCore";

export default function AiAutogenesisField() {
  const particles = Array.from({ length: 60 });
  const plates = Array.from({ length: 8 });
  const veins = Array.from({ length: 5 });
  const rings = [320, 480, 640];

  return (
    <div className="relative w-full h-full overflow-hidden">
      {particles.map((_, i) => <AiNanoParticle key={i} index={i} />)}
      {veins.map((_, i) => <AiCodeVein key={i} index={i} />)}
      {plates.map((_, i) => <AiBlueprintPlate key={i} index={i} />)}
      {rings.map((size, i) => (
        <AiEvolutionRing key={i} size={size} delay={i * 1.1} />
      ))}
      <AiAutogenesisCore />
    </div>
  );
}
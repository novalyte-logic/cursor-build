import AiMemoryRing from "./AiMemoryRing";
import AiCognitionSkull from "./AiCognitionSkull";
import AiNeuralVapor from "./AiNeuralVapor";
import AiAstralBrainCore from "./AiAstralBrainCore";

export default function AiAstralField() {
  const skulls = Array.from({ length: 8 });
  const vapors = Array.from({ length: 12 });

  return (
    <div className="relative w-full h-full overflow-hidden">
      {vapors.map((_, i) => (
        <AiNeuralVapor key={i} index={i} />
      ))}

      <AiMemoryRing size={380} delay={0} />
      <AiMemoryRing size={520} delay={1} />
      <AiMemoryRing size={660} delay={2} />

      {skulls.map((_, i) => (
        <AiCognitionSkull key={i} index={i} />
      ))}

      <AiAstralBrainCore />
    </div>
  );
}
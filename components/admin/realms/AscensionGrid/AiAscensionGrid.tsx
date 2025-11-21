import AiAscensionParticle from "./AiAscensionParticle";
import AiAscensionBeam from "./AiAscensionBeam";

export default function AiAscensionGrid() {
  const particles = Array.from({ length: 120 });

  return (
    <div className="relative w-full h-full overflow-hidden">
      <AiAscensionBeam />
      <div className="absolute inset-0 grid grid-cols-12 gap-4 opacity-40">
        {particles.map((_, i) => (
          <AiAscensionParticle key={i} />
        ))}
      </div>
    </div>
  );
}
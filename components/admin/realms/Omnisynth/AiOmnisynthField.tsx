import AiOmniBeam from "./AiOmniBeam";
import AiOmniWave from "./AiOmniWave";
import AiOmniPlate from "./AiOmniPlate";
import AiOmnisynthCore from "./AiOmnisynthCore";

export default function AiOmnisynthField() {
  const plates = Array.from({ length: 6 });

  return (
    <div className="relative w-full h-full overflow-hidden">
      <AiOmniWave />
      {plates.map((_, i) => (
        <AiOmniPlate key={i} index={i} />
      ))}
      <AiOmniBeam />
      <AiOmnisynthCore />
    </div>
  );
}
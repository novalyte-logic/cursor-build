import AiLumenBeam from "./AiLumenBeam";
import AiRefractorCrystal from "./AiRefractorCrystal";
import AiLogicCube from "./AiLogicCube";
import AiLumenGateCore from "./AiLumenGateCore";

export default function AiLumenField() {
  const cubes = Array.from({ length: 22 });
  const crystals = Array.from({ length: 12 });

  return (
    <div className="relative w-full h-full overflow-hidden">
      <AiLumenBeam />

      {crystals.map((_, i) => (
        <AiRefractorCrystal key={i} index={i} />
      ))}

      {cubes.map((_, i) => (
        <AiLogicCube key={i} index={i} />
      ))}

      <AiLumenGateCore />
    </div>
  );
}

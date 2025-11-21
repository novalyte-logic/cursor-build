import AiLuminosPillar from "./AiLuminosPillar";
import AiLuminosRipple from "./AiLuminosRipple";
import AiLuminosFloor from "./AiLuminosFloor";

export default function AiLuminosGrid() {
  const pillars = Array.from({ length: 9 }); // 3x3 grid
  return (
    <div className="relative w-full h-full overflow-hidden">
      <AiLuminosFloor />
      <AiLuminosRipple />

      <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 place-items-center">
        {pillars.map((_, i) => (
          <AiLuminosPillar key={i} />
        ))}
      </div>
    </div>
  );
}

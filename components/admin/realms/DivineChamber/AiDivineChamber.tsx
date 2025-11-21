import AiDivineRipple from "./AiDivineRipple";
import AiDivineSlab from "./AiDivineSlab";
import AiDivineCore from "./AiDivineCore";

export default function AiDivineChamber() {
  const slabs = Array.from({ length: 5 });

  return (
    <div className="relative w-full h-full overflow-hidden">
      <AiDivineRipple />
      {slabs.map((_, i) => (
        <AiDivineSlab key={i} delay={i * 0.8} />
      ))}
      <AiDivineCore />
    </div>
  );
}
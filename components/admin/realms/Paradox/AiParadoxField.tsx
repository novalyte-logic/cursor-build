import AiParadoxArc from "./AiParadoxArc";
import AiLatticeGrid from "./AiLatticeGrid";
import AiLogicShard from "./AiLogicShard";
import AiParadoxCore from "./AiParadoxCore";

export default function AiParadoxField() {
  const shards = Array.from({ length: 35 });
  const arcs = Array.from({ length: 5 });

  return (
    <div className="relative w-full h-full overflow-hidden">
      <AiLatticeGrid />

      {arcs.map((_, i) => (
        <AiParadoxArc key={i} index={i} />
      ))}

      {shards.map((_, i) => (
        <AiLogicShard key={i} index={i} />
      ))}

      <AiParadoxCore />
    </div>
  );
}
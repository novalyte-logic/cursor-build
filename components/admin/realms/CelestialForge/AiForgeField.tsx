import AiMoltenStream from "./AiMoltenStream";
import AiHammerShock from "./AiHammerShock";
import AiForgeEmber from "./AiForgeEmber";
import AiIdeaCore from "./AiIdeaCore";
import AiForgeAnvil from "./AiForgeAnvil";

export default function AiForgeField() {
  const embers = Array.from({ length: 40 });
  const streams = Array.from({ length: 4 });
  const shocks = [0, 1, 2];

  return (
    <div className="relative w-full h-full overflow-hidden">
      {streams.map((_, i) => <AiMoltenStream key={i} index={i} />)}
      {embers.map((_, i) => <AiForgeEmber key={i} index={i} />)}
      {shocks.map((s) => <AiHammerShock key={s} index={s} />)}
      <AiIdeaCore />
      <AiForgeAnvil />
    </div>
  );
}
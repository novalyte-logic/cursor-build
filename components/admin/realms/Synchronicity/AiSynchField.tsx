import AiLinkArc from "./AiLinkArc";
import AiResonanceBridge from "./AiResonanceBridge";
import AiSynchronyWave from "./AiSynchronyWave";
import AiDimensionThread from "./AiDimensionThread";
import AiHarmonyNode from "./AiHarmonyNode";
import AiPulsarCore from "./AiPulsarCore";

export default function AiSynchField() {
  const arcs = Array.from({ length: 14 });
  const bridges = Array.from({ length: 6 });
  const waves = Array.from({ length: 4 });
  const nodes = Array.from({ length: 25 });
  const threads = Array.from({ length: 18 });

  return (
    <div className="relative w-full h-full overflow-hidden">
      {threads.map((_, i) => <AiDimensionThread key={i} index={i} />)}
      {bridges.map((_, i) => <AiResonanceBridge key={i} index={i} />)}
      {arcs.map((_, i) => <AiLinkArc key={i} index={i} />)}
      {nodes.map((_, i) => <AiHarmonyNode key={i} index={i} />)}
      {waves.map((_, i) => <AiSynchronyWave key={i} index={i} />)}
      <AiPulsarCore />
    </div>
  );
}

import AiTimeThread from "./AiTimeThread";
import AiWeaveBeam from "./AiWeaveBeam";
import AiNarrativeNode from "./AiNarrativeNode";
import AiFutureString from "./AiFutureString";
import AiChronoCore from "./AiChronoCore";

export default function AiChronoField() {
  const threads = Array.from({ length: 20 });
  const beams = Array.from({ length: 6 });
  const nodes = Array.from({ length: 25 });
  const futures = Array.from({ length: 18 });

  return (
    <div className="relative w-full h-full overflow-hidden">
      {threads.map((_, i) => <AiTimeThread key={i} index={i} />)}
      {beams.map((_, i) => <AiWeaveBeam key={i} index={i} />)}
      {nodes.map((_, i) => <AiNarrativeNode key={i} index={i} />)}
      {futures.map((_, i) => <AiFutureString key={i} index={i} />)}
      <AiChronoCore />
    </div>
  );
}

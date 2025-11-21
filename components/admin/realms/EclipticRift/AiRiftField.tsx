import AiRiftTear from "./AiRiftTear";
import AiSynapseRing from "./AiSynapseRing";
import AiMindEcho from "./AiMindEcho";
import AiEclipseCore from "./AiEclipseCore";

export default function AiRiftField() {
  const echoes = Array.from({ length: 35 });

  return (
    <div className="relative w-full h-full overflow-hidden">
      <AiRiftTear />

      {echoes.map((_, i) => (
        <AiMindEcho key={i} index={i} />
      ))}

      <AiSynapseRing side="left" />
      <AiSynapseRing side="right" />

      <AiEclipseCore />
    </div>
  );
}

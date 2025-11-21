import AiConduitPath from "./AiConduitPath";
import AiConduitPulse from "./AiConduitPulse";
import AiConduitNexus from "./AiConduitNexus";

export default function AiConduitNetwork() {
  const paths = Array.from({ length: 18 });

  return (
    <div className="relative w-full h-full overflow-hidden">
      {paths.map((_, i) => (
        <AiConduitPath key={i} />
      ))}

      <AiConduitPulse />
      <AiConduitNexus />
    </div>
  );
}

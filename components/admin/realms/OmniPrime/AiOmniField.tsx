import AiFractalRing from "./AiFractalRing";
import AiGalaxy from "./AiGalaxy";
import AiPulsar from "./AiPulsar";
import AiOmniThread from "./AiOmniThread";
import AiOmniCore from "./AiOmniCore";

export default function AiOmniField() {
  const rings = Array.from({ length: 12 });
  const galaxies = Array.from({ length: 6 });
  const threads = Array.from({ length: 22 });
  const pulsars = Array.from({ length: 5 });

  return (
    <div className="relative w-full h-full overflow-hidden">
      {threads.map((_, i) => <AiOmniThread key={i} index={i} />)}
      {rings.map((_, i) => <AiFractalRing key={i} index={i} />)}
      {galaxies.map((_, i) => <AiGalaxy key={i} index={i} />)}
      {pulsars.map((_, i) => <AiPulsar key={i} index={i} />)}
      <AiOmniCore />
    </div>
  );
}
import AiThoughtMirror from "./AiThoughtMirror";
import AiIntrospectionBeam from "./AiIntrospectionBeam";
import AiSelfParticle from "./AiSelfParticle";
import AiPerceptionRing from "./AiPerceptionRing";
import AiMetaSelfCore from "./AiMetaSelfCore";

export default function AiMetaSelfField() {
  const mirrors = Array.from({ length: 12 });
  const particles = Array.from({ length: 45 });
  const beams = Array.from({ length: 5 });
  const rings = [320, 480, 650, 820];

  return (
    <div className="relative w-full h-full overflow-hidden">
      {particles.map((_, i) => <AiSelfParticle key={i} index={i} />)}
      {beams.map((_, i) => <AiIntrospectionBeam key={i} index={i} />)}
      {mirrors.map((_, i) => <AiThoughtMirror key={i} index={i} />)}
      {rings.map((size, i) => (
        <AiPerceptionRing key={i} size={size} delay={i * 1.2} />
      ))}
      <AiMetaSelfCore />
    </div>
  );
}

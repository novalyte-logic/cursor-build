import AiVortexSwirl from "./AiVortexSwirl";
import AiVortexRing from "./AiVortexRing";
import AiVortexCore from "./AiVortexCore";

export default function AiCerebralVortex() {
  return (
    <div className="relative w-full h-full overflow-hidden">
      <AiVortexSwirl />
      <AiVortexRing />
      <AiVortexCore />
    </div>
  );
}

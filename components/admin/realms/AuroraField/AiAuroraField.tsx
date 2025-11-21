import AiAuroraWave from "./AiAuroraWave";
import AiAuroraFilament from "./AiAuroraFilament";
import AiAuroraCore from "./AiAuroraCore";

export default function AiAuroraField() {
  return (
    <div className="relative w-full h-full overflow-hidden">
      <AiAuroraWave />
      <AiAuroraFilament />
      <AiAuroraCore />
    </div>
  );
}
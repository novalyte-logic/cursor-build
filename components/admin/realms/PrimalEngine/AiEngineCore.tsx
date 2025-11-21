import AiEnginePulse from "./AiEnginePulse";
import AiEngineRings from "./AiEngineRings";
import AiEngineHeat from "./AiEngineHeat";

export default function AiEngineCore() {
  return (
    <div className="relative w-full h-full overflow-hidden flex items-center justify-center">
      <AiEngineHeat />
      <AiEngineRings />
      <AiEnginePulse />
    </div>
  );
}
import AiAstralWave from "./AiAstralWave";
import AiAstralNode from "./AiAstralNode";
import AiAstralGrid from "./AiAstralGrid";

export default function AiAstralMatrix() {
  return (
    <div className="relative w-full h-full overflow-hidden">
      <AiAstralWave />
      <AiAstralGrid />

      <div className="absolute inset-0 flex items-center justify-center">
        <AiAstralNode size={80} intensity={1.0} center />
      </div>
    </div>
  );
}
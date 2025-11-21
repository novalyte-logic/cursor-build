import AiStarSwarm from "./AiStarSwarm";
import AiGravityWell from "./AiGravityWell";
import AiThoughtFragment from "./AiThoughtFragment";
import AiSingularityCore from "./AiSingularityCore";

export default function AiNeurostarField() {
  const fragments = Array.from({ length: 50 });

  return (
    <div className="relative w-full h-full overflow-hidden">
      <AiStarSwarm />
      <AiGravityWell />

      {fragments.map((_, i) => (
        <AiThoughtFragment key={i} index={i} />
      ))}

      <AiSingularityCore />
    </div>
  );
}

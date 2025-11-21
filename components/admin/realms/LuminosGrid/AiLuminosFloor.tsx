export default function AiLuminosFloor() {
  const lines = Array.from({ length: 16 });
  return (
    <div className="absolute inset-0 flex flex-row">
      {lines.map((_, i) => (
        <div
          key={i}
          className="flex-1 border-r border-electric-blue/10"
        />
      ))}
    </div>
  );
}

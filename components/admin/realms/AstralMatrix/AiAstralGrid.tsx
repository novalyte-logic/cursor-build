export default function AiAstralGrid() {
  const points = Array.from({ length: 80 });

  return (
    <div className="absolute inset-0">
      {points.map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 bg-electric-blue/30 rounded-full animate-pulse"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        />
      ))}
    </div>
  );
}
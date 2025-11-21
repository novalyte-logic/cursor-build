export default function AiAuroraFilament() {
  const lines = Array.from({ length: 40 });

  return (
    <div className="absolute inset-0 opacity-40">
      {lines.map((_, i) => (
        <div
          key={i}
          className="absolute w-px h-32 bg-electric-blue/30 blur-sm animate-pulse"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        />
      ))}
    </div>
  );
}
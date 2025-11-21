export default function AiFractalPulse() {
  const dots = Array.from({ length: 120 });
  return (
    <div className="absolute inset-0 opacity-40">
      {dots.map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-electric-blue/40 rounded-full animate-pulse"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`
          }}
        />
      ))}
    </div>
  );
}

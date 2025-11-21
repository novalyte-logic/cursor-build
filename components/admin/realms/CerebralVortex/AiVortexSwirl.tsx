export default function AiVortexSwirl() {
  const particles = Array.from({ length: 90 });

  return (
    <div className="absolute inset-0 opacity-50">
      {particles.map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-electric-blue/30 rounded-full animate-[vortexSpin_8s_linear_infinite]"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`
          }}
        />
      ))}
    </div>
  );
}

export default function AiStarSwarm() {
  const stars = Array.from({ length: 80 });

  return (
    <div className="absolute inset-0">
      {stars.map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-electric-blue/70 animate-[starDrift_8s_linear_infinite]"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${i * 0.1}s`,
          }}
        />
      ))}
    </div>
  );
}

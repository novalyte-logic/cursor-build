export default function AiEngineRings() {
  const rings = [180, 260, 340, 420];
  return (
    <div className="absolute inset-0 flex items-center justify-center opacity-40">
      {rings.map((r, i) => (
        <div
          key={i}
          className="absolute rounded-full border border-electric-blue/30 animate-[engineRing_6s_linear_infinite]"
          style={{ width: r, height: r, animationDelay: `${i * 0.5}s` }}
        />
      ))}
    </div>
  );
}
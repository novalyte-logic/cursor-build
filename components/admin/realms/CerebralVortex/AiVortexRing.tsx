export default function AiVortexRing() {
  const rings = [120, 200, 280, 360];

  return (
    <div className="absolute inset-0 flex items-center justify-center opacity-40">
      {rings.map((r, i) => (
        <div
          key={i}
          className="absolute rounded-full border border-electric-blue/20 animate-[ringRotate_7s_linear_infinite]"
          style={{ width: r, height: r }}
        />
      ))}
    </div>
  );
}

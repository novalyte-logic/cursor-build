export default function AiAstralNode({ size = 40, intensity = 0.6, center = false }) {
  return (
    <div
      className="relative"
      style={{
        width: size,
        height: size,
        margin: center ? "0 auto" : undefined,
      }}
    >
      <div
        className="absolute inset-0 rounded-xl bg-electric-blue/40 blur-2xl animate-ping"
        style={{ opacity: intensity }}
      />
      <div className="absolute inset-0 rounded-xl bg-electric-blue opacity-80" />
    </div>
  );
}
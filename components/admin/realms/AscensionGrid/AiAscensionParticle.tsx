export default function AiAscensionParticle() {
  const size = Math.random() * 4 + 2;

  return (
    <div
      className="bg-electric-blue/30 rounded-full animate-pulse"
      style={{
        width: size,
        height: size,
        marginLeft: `${Math.random() * 20}px`,
        marginTop: `${Math.random() * 20}px`,
      }}
    />
  );
}
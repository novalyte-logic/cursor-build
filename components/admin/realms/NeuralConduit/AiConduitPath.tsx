export default function AiConduitPath() {
  return (
    <div
      className="absolute bg-electric-blue/20 h-px animate-[conduitFlow_5s_linear_infinite]"
      style={{
        width: `${40 + Math.random() * 60}%`,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 30}%`,
      }}
    />
  );
}

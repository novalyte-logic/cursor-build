export default function AiOverdriveArc() {
  const arcs = Array.from({ length: 14 });
  return (
    <div className="absolute inset-0 opacity-70">
      {arcs.map((_, i) => (
        <div
          key={i}
          className="absolute border-t border-electric-blue/40 rounded-full animate-[arcSpin_6s_linear_infinite]"
          style={{
            width: `${150 + i * 30}px`,
            height: `${150 + i * 30}px`,
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%) rotate(0deg)",
            animationDelay: `${i * 100}ms`
          }}
        />
      ))}
    </div>
  );
}

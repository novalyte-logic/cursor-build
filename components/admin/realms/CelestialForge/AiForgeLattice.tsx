export default function AiForgeLattice() {
  const lines = Array.from({ length: 40 });

  return (
    <div className="absolute inset-0 opacity-20">
      {lines.map((_, i) => (
        <div
          key={i}
          className="absolute bg-electric-blue/20"
          style={{
            width: i % 2 === 0 ? "1px" : "100%",
            height: i % 2 === 0 ? "100%" : "1px",
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`
          }}
        />
      ))}
    </div>
  );
}

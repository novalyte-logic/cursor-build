export default function AiLuminosPillar() {
  return (
    <div className="relative w-10 h-40 flex items-center justify-center">
      <div className="absolute w-3 h-full bg-electric-blue/20 blur-xl rounded-lg animate-[pillarGlow_3s_ease-in-out_infinite]" />
      <div className="absolute w-1 h-full bg-electric-blue/80 rounded-lg" />
    </div>
  );
}

export default function AiEnginePulse() {
  return (
    <div className="relative flex items-center justify-center">
      <div className="w-48 h-48 rounded-full bg-electric-blue/40 blur-2xl animate-ping" />
      <div className="absolute w-24 h-24 rounded-full bg-electric-blue shadow-[0_0_30px_#3b82f6]" />
    </div>
  );
}
export default function AiParadoxCore() {
  return (
    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
      <div className="w-64 h-64 rounded-full bg-electric-blue/20 blur-[110px]
                      animate-[corePulse_3.6s_steps(3)_infinite]" />

      <div className="absolute w-32 h-32 rounded-full border border-electric-blue
                      shadow-[0_0_140px_#3b82f6]
                      animate-[coreBlink_1.7s_steps(2)_infinite]" />
    </div>
  );
}
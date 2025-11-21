export default function AiConduitPulse() {
  return (
    <div className="absolute inset-0">
      <div className="absolute left-1/2 top-1/2 w-64 h-64 rounded-full 
                      border border-electric-blue/30 blur-xl 
                      animate-[pulseRing_3s_ease-in-out_infinite] 
                      -translate-x-1/2 -translate-y-1/2" />
    </div>
  );
}

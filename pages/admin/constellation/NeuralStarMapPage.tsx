import React from 'react';
import AiStar from "../../../components/admin/constellation/AiStar";
import AiOrbitRing from "../../../components/admin/constellation/AiOrbitRing";

export default function NeuralStarMapPage() {
  const stars = [
    { size: 18, color: "#4FC3F7", label: "Insight Node" },
    { size: 22, color: "#FF6F61", label: "Anomaly Node" },
    { size: 14, color: "#81C784", label: "Memory Node" },
    { size: 20, color: "#BA68C8", label: "Pattern Node" }
  ];

  return (
    <div className="p-8 relative">
      <h1 className="text-white text-2xl font-semibold mb-6">Neural Star Map</h1>

      <div className="relative w-full h-[600px] bg-[#0E0F12] rounded-xl border border-cold-steel overflow-hidden flex items-center justify-center">
        <AiOrbitRing radius={250} />
        <AiOrbitRing radius={400} />
        <AiOrbitRing radius={550} />

        <div className="absolute top-[20%] left-[25%]">
            <AiStar {...stars[0]} />
        </div>
        <div className="absolute top-[40%] right-[15%]">
            <AiStar {...stars[1]} />
        </div>
        <div className="absolute bottom-[25%] left-[40%]">
            <AiStar {...stars[2]} />
        </div>
        <div className="absolute bottom-[50%] right-[50%]">
            <AiStar {...stars[3]} />
        </div>
      </div>
    </div>
  );
}
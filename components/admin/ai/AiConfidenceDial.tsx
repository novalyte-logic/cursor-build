import React from 'react';

export default function AiConfidenceDial({ score }: { score: number }) {
  const rotation = (score / 100) * 180 - 90; // Adjusted for a -90 to +90 degree range

  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-6 flex flex-col items-center">
      <p className="text-white font-medium mb-4">Confidence Level</p>

      <div className="relative w-40 h-20 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full border-t-8 border-l-8 border-r-8 border-cold-steel rounded-t-full"></div>
        <div
          className="absolute bottom-0 left-1/2 w-1 h-16 bg-electric-blue origin-bottom transition-transform duration-500"
          style={{ transform: `translateX(-50%) rotate(${rotation}deg)` }}
        ></div>
         <div className="absolute bottom-0 w-full h-1/2 bg-[#0E0F12]"></div>
      </div>

      <p className="text-text-secondary text-xs mt-3 text-center">
        {score}% Confidence
      </p>
    </div>
  );
}

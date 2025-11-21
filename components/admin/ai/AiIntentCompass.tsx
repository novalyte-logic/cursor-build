import React from 'react';

export default function AiIntentCompass() {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-6 text-center">
      <p className="text-white font-semibold mb-4">Strategic Compass</p>

      <div className="grid grid-cols-3 gap-3 text-xs sm:text-sm">
        <div className="bg-[#1A1B20] text-white rounded-lg py-3">Growth</div>
        <div className="bg-[#1A1B20] text-white rounded-lg py-3">Engagement</div>
        <div className="bg-[#1A1B20] text-white rounded-lg py-3">Retention</div>
        <div className="bg-[#1A1B20] text-white rounded-lg py-3">Acquisition</div>
        <div className="bg-electric-blue text-black font-semibold rounded-lg py-3">
          Focus
        </div>
        <div className="bg-[#1A1B20] text-white rounded-lg py-3">Optimization</div>
        <div className="bg-[#1A1B20] text-white rounded-lg py-3">
          Intelligence
        </div>
        <div className="bg-[#1A1B20] text-white rounded-lg py-3">Operations</div>
        <div className="bg-[#1A1B20] text-white rounded-lg py-3">Expansion</div>
      </div>
    </div>
  );
}
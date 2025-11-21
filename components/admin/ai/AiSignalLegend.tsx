import React from 'react';

export default function AiSignalLegend() {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-6">
      <p className="text-white font-semibold mb-4">Legend</p>

      <ul className="space-y-2 text-sm">
        <li className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-electric-blue"></div><span className="text-text-secondary">Input Signals</span></li>
        <li className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-purple-400"></div><span className="text-text-secondary">Signal Transform</span></li>
        <li className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-400"></div><span className="text-text-secondary">Output Signals</span></li>
      </ul>
    </div>
  );
}

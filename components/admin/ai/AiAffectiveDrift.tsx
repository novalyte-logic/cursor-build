import React from 'react';

export default function AiAffectiveDrift({ drift }: { drift: { direction: string; desc: string; } }) {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-6">
      <p className="text-white font-medium mb-3">Affective Drift</p>
      <p className="text-electric-blue text-lg font-bold">{drift.direction}</p>
      <p className="text-text-secondary text-xs mt-1">{drift.desc}</p>
    </div>
  );
}

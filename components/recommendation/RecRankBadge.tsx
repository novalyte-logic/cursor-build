import React from 'react';

export default function RecRankBadge({ rank }: { rank: number }) {
  return (
    <span className="px-3 py-1 bg-electric-blue text-black text-[10px] rounded-lg font-bold">
      #{rank} Ranked
    </span>
  );
}
import React from 'react';

export default function RecReasonBlurb({ reason }: { reason: string }) {
  return (
    <p className="text-text-secondary text-[11px] bg-[#0E0F12] border border-cold-steel rounded-lg p-3 h-14 line-clamp-3">
      {reason}
    </p>
  );
}
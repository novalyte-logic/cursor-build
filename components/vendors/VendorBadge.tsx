import React from 'react';

export default function VendorBadge({ label }: { label: string }) {
  return (
    <span className="px-3 py-1 bg-electric-blue text-black rounded-lg text-xs font-semibold">
      {label}
    </span>
  );
}
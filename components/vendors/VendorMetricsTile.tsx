import React from 'react';

export default function VendorMetricsTile({ label, value }: { label: string, value: string }) {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-4">
      <p className="text-text-secondary text-xs">{label}</p>
      <p className="text-white text-xl font-semibold">{value}</p>
    </div>
  );
}
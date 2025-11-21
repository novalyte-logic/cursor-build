import React from 'react';

export default function VendorStatusCard({ status }: { status: string }) {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-5 text-center">
      <p className="text-white text-xs mb-2">Approval Status</p>
      <p className="text-electric-blue text-xl font-bold">{status}</p>
    </div>
  );
}
import React from 'react';

export default function VendorWizardStep({ title, children }: { title: string, children?: React.ReactNode }) {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-6 mb-6">
      <p className="text-white text-sm font-semibold mb-4">{title}</p>
      {children}
    </div>
  );
}
import React from 'react';

export default function VendorFormField({ label, placeholder }: { label: string, placeholder: string }) {
  return (
    <div className="mb-4">
      <p className="text-white text-xs mb-1">{label}</p>
      <input
        placeholder={placeholder}
        className="w-full bg-[#1A1B20] text-white text-xs p-3 rounded-lg border border-cold-steel"
      />
    </div>
  );
}
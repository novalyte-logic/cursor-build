import React from 'react';

interface AiMemorySlotProps {
  label: string;
  value: string;
}

const AiMemorySlot: React.FC<AiMemorySlotProps> = ({ label, value }) => {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-lg p-4">
      <p className="text-white text-xs font-semibold">{label}</p>
      <p className="text-electric-blue text-xs mt-1">{value}</p>
    </div>
  );
};

export default AiMemorySlot;

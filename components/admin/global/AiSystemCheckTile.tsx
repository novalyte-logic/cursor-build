import React from 'react';

interface AiSystemCheckTileProps {
  label: string;
  status: string;
}

const AiSystemCheckTile: React.FC<AiSystemCheckTileProps> = ({ label, status }) => {
  return (
    <div className="bg-[#0F1014] border border-cold-steel p-4 rounded-xl">
      <p className="text-white text-xs">{label}</p>
      <p className="text-electric-blue text-lg font-bold mt-1">{status}</p>
    </div>
  );
};

export default AiSystemCheckTile;

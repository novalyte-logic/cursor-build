import React from 'react';

interface AiSubsystemTileProps {
  name: string;
  status: string;
}

const AiSubsystemTile: React.FC<AiSubsystemTileProps> = ({ name, status }) => {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-4">
      <p className="text-white text-sm font-semibold">{name}</p>
      <p className="text-electric-blue text-lg font-bold mt-1">{status}</p>
    </div>
  );
};

export default AiSubsystemTile;
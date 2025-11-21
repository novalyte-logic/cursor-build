import React from 'react';

interface AiGlobalMetricTileProps {
  label: string;
  value: string | number;
}

const AiGlobalMetricTile: React.FC<AiGlobalMetricTileProps> = ({ label, value }) => {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-5">
      <p className="text-text-secondary text-xs">{label}</p>
      <p className="text-white text-2xl font-bold mt-1">{value}</p>
    </div>
  );
};

export default AiGlobalMetricTile;

import React from 'react';

interface AiBiasFlagProps {
  label: string;
}

const AiBiasFlag: React.FC<AiBiasFlagProps> = ({ label }) => {
  return (
    <span className="px-3 py-1 bg-[#FF5555] text-white text-[10px] rounded-lg font-bold">
      {label}
    </span>
  );
};

export default AiBiasFlag;

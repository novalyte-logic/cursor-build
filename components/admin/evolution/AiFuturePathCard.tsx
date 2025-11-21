import React from 'react';

interface AiFuturePathCardProps {
  label: string;
  probability: number;
}

const AiFuturePathCard: React.FC<AiFuturePathCardProps> = ({ label, probability }) => {
  return (
    <div className="bg-[#0F1014] border border-electric-blue rounded-xl p-4">
      <p className="text-white text-xs font-semibold">{label}</p>
      <p className="text-electric-blue text-sm mt-1 font-bold">
        {probability}% Likely
      </p>
    </div>
  );
};

export default AiFuturePathCard;

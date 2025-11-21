import React from 'react';

interface AiPolarityMeterProps {
  score: number;
}

const AiPolarityMeter: React.FC<AiPolarityMeterProps> = ({ score }) => {
  return (
    <div className="mt-3">
      <p className="text-text-secondary text-xs mb-1">Polarity</p>
      <div className="w-full bg-[#1A1B20] h-2 rounded-full">
        <div className="h-full bg-[#FF5555] rounded-full" style={{ width: score + '%' }}></div>
      </div>
    </div>
  );
};

export default AiPolarityMeter;

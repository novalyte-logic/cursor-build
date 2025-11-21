import React from 'react';

interface AiDriftVectorBarProps {
  drift: number;
}

const AiDriftVectorBar: React.FC<AiDriftVectorBarProps> = ({ drift }) => {
  return (
    <div className="mt-2">
      <p className="text-text-secondary text-xs mb-1">Cognitive Drift</p>
      <div className="w-full bg-[#1A1B20] h-2 rounded-full">
        <div className="h-full bg-electric-blue rounded-full" style={{ width: drift + '%' }}></div>
      </div>
    </div>
  );
};

export default AiDriftVectorBar;

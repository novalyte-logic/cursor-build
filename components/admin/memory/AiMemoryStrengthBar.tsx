import React from 'react';

interface AiMemoryStrengthBarProps {
  strength: number;
}

const AiMemoryStrengthBar: React.FC<AiMemoryStrengthBarProps> = ({ strength }) => {
  return (
    <div className="mt-2">
      <p className="text-text-secondary text-[10px] mb-1">Memory Strength</p>
      <div className="w-full bg-[#1A1B20] h-2 rounded-full">
        <div className="h-full bg-electric-blue rounded-full" style={{ width: strength + '%' }}></div>
      </div>
    </div>
  );
};

export default AiMemoryStrengthBar;

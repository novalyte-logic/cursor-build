import React from 'react';

interface AiMemoryDecayBarProps {
  decay: number;
}

const AiMemoryDecayBar: React.FC<AiMemoryDecayBarProps> = ({ decay }) => {
  return (
    <div className="mt-2">
      <p className="text-text-secondary text-[10px] mb-1">Memory Decay</p>
      <div className="w-full bg-[#1A1B20] h-2 rounded-full">
        <div className="h-full bg-[#FF5555] rounded-full" style={{ width: decay + '%' }}></div>
      </div>
    </div>
  );
};

export default AiMemoryDecayBar;

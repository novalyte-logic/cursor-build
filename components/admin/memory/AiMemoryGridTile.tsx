import React from 'react';
import AiMemorySlot from "./AiMemorySlot";
import AiMemoryStrengthBar from "./AiMemoryStrengthBar";
import AiMemoryDecayBar from "./AiMemoryDecayBar";

interface Memory {
  label: string;
  strength: number;
  decay: number;
}

interface AiMemoryGridTileProps {
  memory: Memory;
}

const AiMemoryGridTile: React.FC<AiMemoryGridTileProps> = ({ memory }) => {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-5">
      <AiMemorySlot label={memory.label} value="Stored Concept" />
      <AiMemoryStrengthBar strength={memory.strength} />
      <AiMemoryDecayBar decay={memory.decay} />
    </div>
  );
};

export default AiMemoryGridTile;

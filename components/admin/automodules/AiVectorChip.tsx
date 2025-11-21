import React from 'react';

export default function AiVectorChip({ value }: { value: string | number }) {
  return (
    <span className="px-3 py-1 bg-[#1A1B20] text-text-secondary rounded-lg text-[10px]">
      Vector {value}
    </span>
  );
}

import React from 'react';

interface AiStarProps {
  size: number;
  color: string;
  label: string;
}

const AiStar: React.FC<AiStarProps> = ({ size, color, label }) => {
  return (
    <div className="flex flex-col items-center">
      <div
        className="rounded-full animate-pulse"
        style={{
          width: size,
          height: size,
          backgroundColor: color
        }}
      ></div>
      <p className="text-text-secondary text-[10px] mt-1">{label}</p>
    </div>
  );
}

export default AiStar;
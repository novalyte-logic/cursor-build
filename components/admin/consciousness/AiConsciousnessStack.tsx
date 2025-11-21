import React from 'react';

interface AiConsciousnessStackProps {
  values: number[];
}

const AiConsciousnessStack: React.FC<AiConsciousnessStackProps> = ({ values }) => {
  return (
    <div className="flex items-end gap-2 h-full">
      {values.map((v, i) => (
        <div
          key={i}
          className="w-4 bg-electric-blue rounded-md transition-all duration-700"
          style={{ height: v + "px" }}
        ></div>
      ))}
    </div>
  );
};

export default AiConsciousnessStack;
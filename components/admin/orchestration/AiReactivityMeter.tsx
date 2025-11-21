import React from 'react';

interface AiReactivityMeterProps {
  level: number;
}

const AiReactivityMeter: React.FC<AiReactivityMeterProps> = ({ level }) => {
  return (
    <div>
      <p className="text-text-secondary text-[10px]">Reactivity</p>
      <div className="w-full bg-[#1A1B20] h-2 rounded-full mt-1">
        <div
          className="h-full bg-electric-blue rounded-full"
          style={{ width: level + "%" }}
        ></div>
      </div>
    </div>
  );
};

export default AiReactivityMeter;
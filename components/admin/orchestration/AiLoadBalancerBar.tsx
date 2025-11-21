import React from 'react';

interface AiLoadBalancerBarProps {
  load: number;
}

const AiLoadBalancerBar: React.FC<AiLoadBalancerBarProps> = ({ load }) => {
  return (
    <div className="mt-3">
      <p className="text-text-secondary text-[10px]">AI Load Distribution</p>
      <div className="w-full bg-[#1A1B20] h-2 rounded-full mt-1">
        <div
          className="h-full bg-[#FF5555] rounded-full"
          style={{ width: load + "%" }}
        ></div>
      </div>
    </div>
  );
};

export default AiLoadBalancerBar;
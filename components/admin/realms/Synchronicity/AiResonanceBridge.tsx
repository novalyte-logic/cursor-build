import React from 'react';

// FIX: Converted component to React.FC and defined a props interface to correctly handle React's special `key` prop, resolving the type error when used in a list.
interface AiResonanceBridgeProps {
  index?: number;
}

const AiResonanceBridge: React.FC<AiResonanceBridgeProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute w-full h-[3px] bg-electric-blue/25 blur-sm
                 animate-[bridgePulse_7s_ease_infinite]"
      style={{
        top: `${20 + index * 12}%`,
        animationDelay: `${index * 0.7}s`
      }}
    />
  );
}

export default AiResonanceBridge;

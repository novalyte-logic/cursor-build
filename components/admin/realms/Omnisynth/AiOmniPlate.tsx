import React from 'react';

// FIX: Converted component to React.FC and defined a props interface to correctly handle React's special `key` prop, resolving the type error when used in a list.
interface AiOmniPlateProps {
    index?: number;
}

const AiOmniPlate: React.FC<AiOmniPlateProps> = ({ index = 0 }) => {
  const size = 120 + index * 40;
  return (
    <div
      className="absolute left-1/2 top-1/2 rounded-full border border-electric-blue/20 animate-[omniPlateSpin_7s_linear_infinite]"
      style={{
        width: size,
        height: size,
        marginLeft: -size / 2,
        marginTop: -size / 2,
      }}
    />
  );
}

export default AiOmniPlate;
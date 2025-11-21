import React from 'react';

// FIX: Converted component to React.FC and defined a props interface to correctly handle React's special `key` prop, resolving the type error when used in a list.
interface AiSynchronyWaveProps {
  index?: number;
}

const AiSynchronyWave: React.FC<AiSynchronyWaveProps> = ({ index = 0 }) => {
  return (
    <div
      className="absolute left-1/2 top-1/2 rounded-full border border-electric-blue/20
                 animate-[syncWave_13s_linear_infinite]"
      style={{
        width: `${300 + index * 120}px`,
        height: `${300 + index * 120}px`,
        marginLeft: `-${150 + index * 60}px`,
        marginTop: `-${150 + index * 60}px`,
        animationDelay: `${index * 1.4}s`
      }}
    />
  );
}

export default AiSynchronyWave;

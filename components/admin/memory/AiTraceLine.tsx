import React from 'react';

interface AiTraceLineProps {
  text: string;
}

const AiTraceLine: React.FC<AiTraceLineProps> = ({ text }) => {
  return (
    <p className="text-text-secondary text-[11px] border-l-2 border-electric-blue pl-3 my-2">
      {text}
    </p>
  );
};

export default AiTraceLine;

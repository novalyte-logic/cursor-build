import React from 'react';

interface AiBehaviorTunerProps {
  label: string;
  value: string | number;
}

const AiBehaviorTuner: React.FC<AiBehaviorTunerProps> = ({ label, value }) => {
  return (
    <div className="bg-[#1A1B20] p-3 rounded-lg border border-cold-steel">
      <p className="text-text-secondary text-[10px]">{label}</p>
      <p className="text-electric-blue text-sm font-bold mt-1">{value}</p>
    </div>
  );
};

export default AiBehaviorTuner;
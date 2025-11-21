import React from 'react';

interface AiDriftClusterProps {
  size: number;
}

const AiDriftCluster: React.FC<AiDriftClusterProps> = ({ size }) => {
  return (
    <div
      className="rounded-full bg-[#FF6F61]/20 blur-xl"
      style={{ width: size, height: size }}
    ></div>
  );
};

export default AiDriftCluster;

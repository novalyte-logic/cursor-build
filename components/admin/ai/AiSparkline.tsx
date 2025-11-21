import React from 'react';

export default function AiSparkline({ values }: { values: number[] }) {
  const points = values
    .map((v, i) => `${(i / (values.length - 1)) * 100},${40 - v}`)
    .join(" ");

  return (
    <svg width="100%" height="40">
      <polyline
        fill="none"
        stroke="#6A74B7"
        strokeWidth="2"
        points={points}
      />
    </svg>
  );
}

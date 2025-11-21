import React from 'react';

export default function AiStatusPill({ status }: { status: 'good' | 'warn' | 'fail' }) {
  const map = {
    good: "bg-green-400 text-black",
    warn: "bg-yellow-400 text-black",
    fail: "bg-red-400 text-white",
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${map[status]}`}>
      {status.toUpperCase()}
    </span>
  );
}

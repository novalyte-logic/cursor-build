import React from 'react';

export default function AiUnifiedEye() {
  return (
    <div className="relative w-32 h-32">
      <div className="absolute inset-0 rounded-full border border-electric-blue animate-spin-slow"></div>
      <div className="absolute inset-4 rounded-full bg-electric-blue/40 blur-sm"></div>
    </div>
  );
}

import React from 'react';

export default function AiIntegrationRings() {
  return (
    <div className="relative w-72 h-72">
      <div className="absolute inset-0 border border-electric-blue/40 rounded-full animate-spin-slowest"></div>
      <div className="absolute inset-6 border border-purple-600/40 rounded-full animate-spin-slow"></div>
      <div className="absolute inset-12 border border-blue-500/40 rounded-full animate-spin"></div>
    </div>
  );
}

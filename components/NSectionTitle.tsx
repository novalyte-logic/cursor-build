import React from 'react';

export const NSectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="mb-8">
    <h2 className="font-ptsans text-2xl sm:text-3xl text-text-white mb-2">
      {children}
    </h2>
    <div className="h-1 w-12 bg-electric-blue rounded-full" />
  </div>
);
import React from 'react';

// FIX: Updated onClick prop type to accept a mouse event, allowing handlers to access the event object (e.g., for e.stopPropagation()).
export const NButton: React.FC<{ children: React.ReactNode; onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void }> = ({ children, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="bg-electric-blue hover:bg-hover-blue text-text-white font-ptsans font-medium px-5 py-2.5 rounded-lg transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue focus-visible:ring-offset-0"
    >
      {children}
    </button>
  );
};
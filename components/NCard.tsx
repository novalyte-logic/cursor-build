import React from 'react';

// FIX: Added an onClick prop to allow the component to be interactive, resolving an error where it was being used with an onClick handler.
export const NCard: React.FC<{ children: React.ReactNode, style?: React.CSSProperties, className?: string, onClick?: (e: React.MouseEvent<HTMLDivElement>) => void }> = ({ children, style, className = '', onClick }) => (
  <div
    onClick={onClick}
    style={style}
    className={`bg-obsidian-smoke rounded-xl border border-cold-steel p-4 sm:p-6 shadow-[0_0_20px_rgba(0,0,0,0.15)] ${className}`}
  >
    {children}
  </div>
);

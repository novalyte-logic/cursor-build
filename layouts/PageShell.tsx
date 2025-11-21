import React from 'react';

export interface PageShellProps {
  children: React.ReactNode;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
}

export const PageShell: React.FC<PageShellProps> = ({ title, subtitle, children }) => {
  return (
    <div className="w-full bg-novalyte-black text-text-white">
      
      {/* Conditionally render the entire page header block */}
      {(title || subtitle) && (
        <div className="w-full px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10 border-b border-cold-steel bg-deep-graphite">
          {title && (
            <h1 className="text-3xl sm:text-4xl font-bold text-text-white font-ptsans">
              {title}
            </h1>
          )}
          {subtitle && (
            <p className="text-text-secondary mt-2 font-ptsans text-base sm:text-lg leading-relaxed max-w-3xl">
              {subtitle}
            </p>
          )}
        </div>
      )}

      {/* Main Page Body */}
      <main className="w-full px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10 font-ptsans">
        {children}
      </main>
    </div>
  );
};
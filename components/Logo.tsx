import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = '' }) => (
    <svg 
        className={className} 
        viewBox="0 0 40 40" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Novalyte AI Logo"
    >
        <circle cx="20" cy="20" r="18" stroke="#A8A8B2" strokeWidth="1.5" />
        {/* Simplified N shape */}
        <path d="M12 28V12H14L26 28H28V12H26L14 28H12Z" fill="#2969FF" />
         {/* The slash */}
        <line x1="9" y1="31" x2="31" y2="9" stroke="rgba(255, 255, 255, 0.4)" strokeWidth="1.5"/>
    </svg>
);

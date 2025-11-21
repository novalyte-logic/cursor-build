import React from 'react';
import { NavLink as RouterNavLink } from 'react-router-dom';

export const NNavLink: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => {
    const navLinkClasses = "font-ptsans font-medium px-4 py-3 rounded-md text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue";
    const activeClasses = "bg-[#1A1A1F] text-electric-blue border-l-2 border-electric-blue";
    const inactiveClasses = "text-text-secondary hover:bg-[#1A1A1F] hover:text-text-white";

    return (
        <RouterNavLink to={to} className={({isActive}) => `${navLinkClasses} ${isActive ? activeClasses : inactiveClasses}`}>
            {children}
        </RouterNavLink>
    );
};
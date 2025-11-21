import React from 'react';
import { useAuth } from '../components/AuthContext';
import { UserMenu } from '../components/UserMenu';

const BellIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
    </svg>
);

const MenuIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
    </svg>
);

export const DashboardTopbar: React.FC = () => {
    const { role } = useAuth();
    
    try {
        return (
            <header className="sticky top-0 z-40 w-full h-16 bg-deep-graphite border-b border-cold-steel flex items-center justify-between px-4 sm:px-6 flex-shrink-0">
                {/* Left Content */}
                <div className="flex items-center gap-4">
                    <button className="text-text-secondary hover:text-white lg:hidden">
                        <MenuIcon />
                    </button>
                    <div className="hidden sm:flex items-center gap-4">
                        <div className="text-sm text-text-secondary">
                            Operational Panel
                        </div>
                        <div className="w-px h-6 bg-cold-steel"></div>
                        {role && (
                            <div className="font-medium text-text-white capitalize">
                                {role}
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Content */}
                <div className="flex items-center gap-3 sm:gap-5">
                    {/* Search Field */}
                    <div>
                        <input
                            type="search"
                            placeholder="Search..."
                            className="bg-deep-graphite border border-cold-steel rounded-lg px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm w-32 sm:w-48 text-text-white placeholder:text-text-tertiary focus:border-electric-blue focus:ring-0 focus:outline-none transition-all"
                        />
                    </div>

                    {/* Notification Bell */}
                    <button className="text-text-secondary hover:text-electric-blue transition-colors duration-150 rounded-full active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue focus-visible:ring-offset-0">
                        <BellIcon />
                    </button>

                    {/* User Avatar & Dropdown */}
                    <UserMenu />
                </div>
            </header>
        );
    } catch(e) {
        console.log("[SAFE_FAIL]", e); 
        return null; 
    }
};

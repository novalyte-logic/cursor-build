import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

const UserIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-text-secondary group-hover:text-electric-blue transition-colors duration-150" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
);

const LogoutIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-text-secondary group-hover:text-electric-blue transition-colors duration-150" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
    </svg>
);

const ChevronDownIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-text-secondary group-hover:text-electric-blue transition-colors duration-150" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);

export const UserMenu: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { user, role, logout } = useAuth();
    const navigate = useNavigate();
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleLogout = () => {
        logout();
        setIsOpen(false);
        navigate('/');
    };

    if (!user || !role) return null;

    const getInitials = (name: string) => {
        const parts = name.split(' ');
        if (parts.length > 1) {
            return `${parts[0].charAt(0)}${parts[1].charAt(0)}`.toUpperCase();
        }
        return name.substring(0, 2).toUpperCase();
    };
    
    // NOTE: Currently only a patient profile page exists. This could be made dynamic later.
    const profilePath = role === 'patient' ? '/patient/profile' : '#';

    return (
        <div className="relative" ref={menuRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="group flex items-center gap-2 p-1 rounded-full transition-colors hover:bg-deep-graphite active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
                aria-haspopup="true"
                aria-expanded={isOpen}
            >
                <div className="w-9 h-9 rounded-full bg-electric-blue flex items-center justify-center font-bold text-sm text-white">
                    {getInitials(user.name)}
                </div>
                <ChevronDownIcon />
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-60 bg-obsidian-smoke rounded-xl shadow-[0_0_20px_rgba(0,0,0,0.15)] border border-cold-steel py-2 z-50 animate-fade-in-down">
                    <div className="px-4 py-3 border-b border-cold-steel mb-2">
                        <p className="font-semibold text-text-white truncate">{user.name}</p>
                        <p className="text-xs text-text-secondary capitalize">{role} Account</p>
                    </div>
                    <nav>
                        <Link
                            to={profilePath}
                            onClick={() => setIsOpen(false)}
                            className="group flex items-center px-4 py-2 text-sm text-text-secondary hover:bg-[#1A1A1F] hover:text-text-white w-full text-left transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
                        >
                            <UserIcon />
                            My Profile
                        </Link>
                        <button
                            onClick={handleLogout}
                            className="group flex items-center px-4 py-2 text-sm text-text-secondary hover:bg-[#1A1A1F] hover:text-text-white w-full text-left transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
                        >
                            <LogoutIcon />
                            Logout
                        </button>
                    </nav>
                </div>
            )}
        </div>
    );
};
import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '../components/Logo';

export const DashboardFooter: React.FC = () => {
    return (
        <footer className="w-full h-14 bg-deep-graphite border-t border-cold-steel flex items-center justify-between px-4 sm:px-6 text-xs sm:text-sm text-text-secondary flex-shrink-0">
            {/* Left side */}
            <div className="flex items-center gap-3">
                <Logo className="h-6 w-6" />
                <span className="hidden sm:inline">Novalyte™ <span className="text-electric-blue font-semibold">AI</span> • v1.0.0</span>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-4 sm:gap-6">
                <Link to="/contact" className="hover:text-text-white transition-colors">Privacy</Link>
                <Link to="/contact" className="hover:text-text-white transition-colors">Terms</Link>
                <Link to="/contact" className="hover:text-text-white transition-colors">Support</Link>
            </div>
        </footer>
    );
};

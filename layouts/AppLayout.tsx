import React from 'react';
import { Outlet } from 'react-router-dom';
import { useAuth } from '../components/AuthContext';
import { DashboardSidebar } from './DashboardSidebar';
import { DashboardTopbar } from './DashboardTopbar';
import { DashboardFooter } from './DashboardFooter';
import { Header } from '../components/Header';
import { Logo } from '../components/Logo';

export const AppLayout: React.FC = () => {
    const { role } = useAuth();
    const isDashboardView = role === 'clinic' || role === 'vendor' || role === 'admin';

    return (
        <>
            {isDashboardView ? (
                <div className="flex flex-col min-h-screen bg-novalyte-black font-ptsans text-text-white">
                    <DashboardTopbar />
                    <div className="flex flex-1 overflow-hidden">
                        <div className="hidden lg:flex lg:flex-shrink-0">
                            <DashboardSidebar />
                        </div>
                        <main className="flex-1 p-4 sm:p-6 overflow-y-auto">
                            <Outlet />
                        </main>
                    </div>
                    <DashboardFooter />
                </div>
            ) : (
                <div className="min-h-screen bg-novalyte-black font-ptsans text-text-white flex flex-col">
                    <Header />
                    <main className="flex-grow">
                        <Outlet />
                    </main>
                    <footer className="bg-deep-graphite p-4 sm:p-6 border-t border-cold-steel text-text-secondary/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
                        <div className="flex items-center gap-3">
                            <Logo className="h-6 w-6" />
                            <span>© 2024 Novalyte™ <span className="text-electric-blue font-semibold">AI</span>. All Rights Reserved.</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <a href="#" className="hover:text-white">Privacy</a>
                            <a href="#" className="hover:text-white">Terms</a>
                        </div>
                    </footer>
                </div>
            )}
        </>
    );
};
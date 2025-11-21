import React from 'react';
import { useNavigate } from 'react-router-dom';
import { NButton } from '../../components/NButton';
import { NCard } from '../../components/NCard';
import { NSectionTitle } from '../../components/NSectionTitle';
import { PageShell } from '../../layouts/PageShell';

const PortalCard: React.FC<{ title: React.ReactNode; children: React.ReactNode; buttonLabel: string; }> = ({ title, children, buttonLabel }) => {
    const navigate = useNavigate();
    return (
        <NCard>
            <h3 className="font-ptsans text-xl sm:text-2xl text-text-white mb-4">{title}</h3>
            <p className="text-base sm:text-lg text-text-secondary leading-snug mb-6">{children}</p>
            <NButton onClick={() => navigate('/login')}>{buttonLabel}</NButton>
        </NCard>
    );
};

export const PortalPage: React.FC = () => (
    <PageShell
        title={<>Partner <span className="text-electric-blue">Portal</span></>}
        subtitle={<>For vendors, clinics, and diagnostic partners to manage listings, equipment data, <span className="text-electric-blue">AI</span> preferences, and performance metrics.</>}
    >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <PortalCard title={<>Clinic <span className="text-electric-blue">Login</span></>} buttonLabel="Access Clinic Dashboard">
                Manage patient programs, access real-time operational analytics, and procure new equipment through the intelligent marketplace.
            </PortalCard>
            <PortalCard title={<>Vendor <span className="text-electric-blue">Login</span></>} buttonLabel="Access Vendor Dashboard">
                Update product listings, track orders and fulfillment, view sales analytics, and manage your presence in the Novalyte™ ecosystem.
            </PortalCard>
        </div>
        
        <div className="mt-10">
            <NSectionTitle>Platform <span className="text-electric-blue">Features</span></NSectionTitle>
            <NCard>
                 <ul className="list-disc list-inside text-base sm:text-lg text-text-secondary leading-snug space-y-2">
                    <li>Real-time performance analytics and reporting.</li>
                    <li><span className="text-electric-blue">AI</span>-driven inventory and procurement recommendations.</li>
                    <li>Secure messaging and communication channels.</li>
                    <li>Streamlined submission and verification workflow for new products.</li>
                </ul>
            </NCard>
        </div>
    </PageShell>
);
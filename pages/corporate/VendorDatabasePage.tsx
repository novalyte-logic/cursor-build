import React from 'react';
import { NCard } from '../../components/NCard';
import { NSectionTitle } from '../../components/NSectionTitle';
import { PageShell } from '../../layouts/PageShell';

export const VendorDatabasePage: React.FC = () => (
    <PageShell>
        <NSectionTitle>Vendor <span className="text-electric-blue">Database</span></NSectionTitle>
        <NCard className="mb-6">
            <input 
                type="search" 
                placeholder="Search for vendors..." 
                className="w-full bg-deep-graphite rounded-lg border border-cold-steel px-4 py-2 text-text-white placeholder:text-text-tertiary focus:border-electric-blue"
            />
        </NCard>
        <div className="flex flex-col gap-4">
            <NCard><p className="text-base sm:text-lg text-text-white">Vendor Category: Diagnostic Imaging</p></NCard>
            <NCard><p className="text-base sm:text-lg text-text-white">Vendor Category: Patient Engagement</p></NCard>
            <NCard><p className="text-base sm:text-lg text-text-white">Vendor Category: Revenue Cycle Management</p></NCard>
        </div>
    </PageShell>
);
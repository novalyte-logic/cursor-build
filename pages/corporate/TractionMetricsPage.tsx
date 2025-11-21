import React from 'react';
import { NCard } from '../../components/NCard';
import { NSectionTitle } from '../../components/NSectionTitle';
import { PageShell } from '../../layouts/PageShell';
import { StatCard } from '../../components/dashboard-widgets/StatCard';

export const TractionMetricsPage: React.FC = () => (
    <PageShell
        title={<>Traction & Key <span className="text-electric-blue">Metrics</span></>}
        subtitle="Quantifiable progress demonstrating our platform's market fit and growth trajectory."
    >
        <div className="space-y-10">
            <div>
                <NSectionTitle>Platform <span className="text-electric-blue">Engagement</span></NSectionTitle>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <StatCard title="Clinics Onboarded" value="1,200+" change="+15% MoM" changeColor="positive" />
                    <StatCard title="Monthly Scans Processed" value="2.5M+" change="+22% MoM" changeColor="positive" />
                    <StatCard title={<>Avg. <span className="text-electric-blue">AI</span> Response Time</>} value="<250ms" />
                </div>
            </div>

            <div>
                <NSectionTitle>Marketplace <span className="text-electric-blue">Growth</span></NSectionTitle>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <StatCard title="Vendors Verified" value="85" />
                    <StatCard title="Active Marketplace Categories" value="12" />
                    <StatCard title="Avg. Product Rating" value="4.7 / 5.0" />
                </div>
            </div>
            
            <div>
                <NSectionTitle><span className="text-electric-blue">Financials</span> (Placeholder)</NSectionTitle>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <StatCard title="Projected ARR" value="$12.5M" />
                    <StatCard title="Gross Margin" value="88%" />
                    <StatCard title="Capital Efficiency" value="4.2x" />
                </div>
            </div>
        </div>
    </PageShell>
);
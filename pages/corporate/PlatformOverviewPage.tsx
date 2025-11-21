import React, { useState, useEffect } from 'react';
import { NCard } from '../../components/NCard';
import { NSectionTitle } from '../../components/NSectionTitle';
import { PageShell } from '../../layouts/PageShell';
import NSectionSkeleton from '../../components/skeletons/NSectionSkeleton';

const ModuleCard: React.FC<{ title: React.ReactNode; children: React.ReactNode }> = ({ title, children }) => (
    <NCard>
        <h3 className="font-ptsans text-xl sm:text-2xl text-text-white mb-4">{title}</h3>
        <p className="text-base sm:text-lg text-text-secondary leading-snug">{children}</p>
    </NCard>
);

export const PlatformOverviewPage: React.FC = () => {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 400);
        return () => clearTimeout(timer);
    }, []);

    if (loading) return <NSectionSkeleton />;

    return (
        <PageShell
            title={<>The Novalyte™ <span className="text-electric-blue">AI</span> <span className="text-electric-blue">Platform</span></>}
            subtitle="A unified operating system for high-performance men's health clinics, integrating diagnostics, procurement, and business intelligence."
        >
            <div className="space-y-12">
                <div>
                    <NSectionTitle>Core <span className="text-electric-blue">Modules</span></NSectionTitle>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <ModuleCard title={<><span className="text-electric-blue">AI</span> Diagnostics <span className="text-electric-blue">Engine</span></>}>
                            Our proprietary engine analyzes inputs from patient assessments and diagnostic devices to provide data-driven insights, supporting clinical decisions and personalized care plans.
                        </ModuleCard>
                        <ModuleCard title={<>Marketplace & Inventory <span className="text-electric-blue">Layer</span></>}>
                            An integrated procurement ecosystem where clinics can source verified equipment and supplies, with <span className="text-electric-blue">AI</span> recommendations based on treatment data and inventory levels.
                        </ModuleCard>
                        <ModuleCard title={<>Real-Time Operational <span className="text-electric-blue">Dashboard</span></>}>
                            The LiveSync Engine powers a central dashboard displaying KPIs on patient flow, revenue cycles, and resource utilization, enabling proactive clinic management.
                        </ModuleCard>
                        <ModuleCard title={<>Patient Experience <span className="text-electric-blue">Layer</span></>}>
                            A suite of tools including a patient portal, automated communications, and program adherence tracking to improve engagement and retention.
                        </ModuleCard>
                        <ModuleCard title={<>Vendor Partner <span className="text-electric-blue">Network</span></>}>
                            A curated network of trusted equipment manufacturers, diagnostic labs, and supplement providers, accessible directly through the platform.
                        </ModuleCard>
                         <ModuleCard title={<>Compliance & Security <span className="text-electric-blue">Core</span></>}>
                            Built with HIPAA compliance at its foundation, ensuring patient data is secure, private, and managed according to the highest industry standards.
                        </ModuleCard>
                    </div>
                </div>

                <div>
                    <NSectionTitle>Platform Data <span className="text-electric-blue">Flow</span></NSectionTitle>
                    <NCard className="bg-deep-graphite">
                         <div className="text-center p-6">
                            <h3 className="font-ptsans text-2xl text-text-white mb-4">[Data <span className="text-electric-blue">Flow</span> Diagram Placeholder]</h3>
                            <p className="text-text-secondary max-w-2xl mx-auto">
                                Patient Data Ingest ➔ <span className="text-electric-blue">AI</span> Processing Layer ➔ Anonymized Insights Engine ➔ Clinic Dashboard & Marketplace Recommendations
                            </p>
                        </div>
                    </NCard>
                </div>
            </div>
        </PageShell>
    );
};

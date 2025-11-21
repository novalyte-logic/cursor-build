import React, { useState, useEffect } from 'react';
import { NCard } from '../../components/NCard';
import { NSectionTitle } from '../../components/NSectionTitle';
import { PageShell } from '../../layouts/PageShell';
import NSectionSkeleton from '../../components/skeletons/NSectionSkeleton';

const UseCaseCard: React.FC<{ title: React.ReactNode; children: React.ReactNode }> = ({ title, children }) => (
    <NCard>
        <h3 className="font-ptsans text-xl sm:text-2xl text-text-white mb-4">{title}</h3>
        <p className="text-base sm:text-lg text-text-secondary leading-snug">{children}</p>
    </NCard>
);

export const MarketplacePage: React.FC = () => {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 400);
        return () => clearTimeout(timer);
    }, []);

    if (loading) return <NSectionSkeleton />;

    return (
        <PageShell
            title={<>The Novalyte™ <span className="text-electric-blue">Marketplace</span></>}
            subtitle={<>An intelligent, integrated procurement layer that connects clinics with a verified network of vendors, powered by <span className="text-electric-blue">AI</span>.</>}
        >
            <div className="space-y-12">
                <div>
                    <NSectionTitle>What the Marketplace <span className="text-electric-blue">Enables</span></NSectionTitle>
                    <NCard>
                        <p className="text-base sm:text-lg text-text-secondary leading-snug">
                            The Novalyte™ Marketplace transcends a simple B2B directory. It is a dynamic infrastructure layer where procurement decisions are informed by real-time clinical data. Our <span className="text-electric-blue">AI</span> analyzes treatment trends and patient needs to recommend the most effective and profitable equipment, supplements, and diagnostic tools, transforming inventory management from a cost center into a strategic advantage.
                        </p>
                    </NCard>
                </div>

                <div>
                    <NSectionTitle>Key <span className="text-electric-blue">Use Cases</span></NSectionTitle>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <UseCaseCard title={<>Clinic Equipment <span className="text-electric-blue">Procurement</span></>}>
                            Clinics can discover, compare, and purchase capital equipment with confidence, using <span className="text-electric-blue">AI</span>-generated scores for ROI potential and clinical utility.
                        </UseCaseCard>
                        <UseCaseCard title={<>Patient Optimization <span className="text-electric-blue">Products</span></>}>
                            Offer patients a curated selection of high-margin, clinically-backed supplements and wellness products directly through the patient portal.
                        </UseCaseCard>
                        <UseCaseCard title={<>Vendor-to-Clinic <span className="text-electric-blue">Distribution</span></>}>
                            Vendors gain direct, data-informed access to a network of high-value clinics, reducing sales cycles and improving market penetration.
                        </UseCaseCard>
                    </div>
                </div>
                
                <div>
                    <NSectionTitle>Marketplace-Dashboard <span className="text-electric-blue">Integration</span></NSectionTitle>
                     <NCard className="bg-deep-graphite text-center">
                        <div className="p-6">
                            <h3 className="font-ptsans text-2xl text-text-white mb-4">[Integration <span className="text-electric-blue">Diagram</span> Placeholder]</h3>
                            <p className="text-text-secondary max-w-2xl mx-auto">
                                Dashboard analytics on treatment popularity directly fuel <span className="text-electric-blue">AI</span> recommendations within the Marketplace, creating a closed-loop system for intelligent procurement.
                            </p>
                        </div>
                    </NCard>
                </div>
            </div>
        </PageShell>
    );
};

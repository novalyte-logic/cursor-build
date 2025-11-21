import React, { useState, useEffect } from 'react';
import { NCard } from '../../components/NCard';
import { NSectionTitle } from '../../components/NSectionTitle';
import { PageShell } from '../../layouts/PageShell';
import NSectionSkeleton from '../../components/skeletons/NSectionSkeleton';

const ArchCard: React.FC<{ title: React.ReactNode; children: React.ReactNode }> = ({ title, children }) => (
    <NCard>
        <h3 className="font-ptsans text-xl sm:text-2xl text-text-white mb-4">{title}</h3>
        <p className="text-base sm:text-lg text-text-secondary leading-snug">{children}</p>
    </NCard>
);

export const ArchitecturePage: React.FC = () => {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 400);
        return () => clearTimeout(timer);
    }, []);

    if (loading) return <NSectionSkeleton />;

    return (
        <PageShell
            title={<>System <span className="text-electric-blue">Architecture</span></>}
            subtitle="Our platform is built on a scalable, secure, and decoupled microservices architecture designed for high availability and real-time data processing."
        >
            <div className="space-y-10">
                <div>
                    <NSectionTitle>System Architecture <span className="text-electric-blue">Overview</span></NSectionTitle>
                    <NCard className="bg-deep-graphite text-center">
                        <div className="bg-novalyte-black rounded-xl border border-cold-steel p-6">
                            <p className="text-text-white text-lg">[ High-Level System <span className="text-electric-blue">Diagram</span> Placeholder ]</p>
                        </div>
                    </NCard>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <ArchCard title={<><span className="text-electric-blue">AI</span> Processing <span className="text-electric-blue">Layer</span> (Vertex <span className="text-electric-blue">AI</span>)</>}>
                        We leverage Google's Vertex <span className="text-electric-blue">AI</span> for scalable model training and low-latency inference. This allows for the rapid deployment of specialized diagnostic and recommendation models.
                    </ArchCard>
                     <ArchCard title={<>Event Tracking <span className="text-electric-blue">Layer</span> (BigQuery)</>}>
                        All platform interactions are captured as immutable events and streamed into BigQuery. This provides a foundation for analytics, auditing, and training future <span className="text-electric-blue">AI</span> models.
                    </ArchCard>
                     <ArchCard title={<>Marketplace Data <span className="text-electric-blue">Layer</span></>}>
                        A dedicated product information management (PIM) system houses structured data on all vendor products, ensuring consistency and enabling powerful filtering and <span className="text-electric-blue">AI</span> recommendations.
                    </ArchCard>
                    <ArchCard title={<>LiveSync <span className="text-electric-blue">Engine</span> for Dashboards</>}>
                        A real-time data pipeline using a publish/subscribe model ensures that clinic and vendor dashboards reflect operational changes with sub-second latency.
                    </ArchCard>
                    <ArchCard title={<>Vendor & Clinic Partner <span className="text-electric-blue">APIs</span></>}>
                        Future-state RESTful APIs will allow third-party systems to integrate directly with the Novalyte™ <span className="text-electric-blue">AI</span> platform for streamlined data exchange and workflow automation.
                    </ArchCard>
                    <ArchCard title={<>Decoupled Frontend <span className="text-electric-blue">UI</span></>}>
                        Our user interfaces are self-contained React applications that communicate with the backend via a secure, unified GraphQL API, allowing for independent updates and scalability.
                    </ArchCard>
                </div>
            </div>
        </PageShell>
    );
};

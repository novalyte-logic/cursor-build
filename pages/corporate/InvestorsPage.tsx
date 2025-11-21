import React, { useState, useEffect } from 'react';
import { NButton } from '../../components/NButton';
import { NCard } from '../../components/NCard';
import { NSectionTitle } from '../../components/NSectionTitle';
import { PageShell } from '../../layouts/PageShell';
import NSectionSkeleton from '../../components/skeletons/NSectionSkeleton';

const RoadmapItem: React.FC<{ quarter: string; title: string; description: string }> = ({ quarter, title, description }) => (
    <div className="relative pl-6 sm:pl-8 py-2 border-l-2 border-cold-steel">
        <div className="absolute -left-2 top-3 w-3 h-3 rounded-full bg-electric-blue"></div>
        <p className="text-sm font-bold text-electric-blue">{quarter}</p>
        <h4 className="text-lg text-text-white font-semibold">{title}</h4>
        <p className="text-text-secondary text-base leading-snug">{description}</p>
    </div>
);

export const InvestorsPage: React.FC = () => {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 400);
        return () => clearTimeout(timer);
    }, []);

    if (loading) return <NSectionSkeleton />;

    return (
        <PageShell
            title={<>Invest in the Future of Men’s Health <span className="text-electric-blue">AI</span></>}
            subtitle="Novalyte™ AI is building the essential infrastructure for the next generation of personalized, data-driven men's healthcare."
        >
            <div className="space-y-12">
                <div>
                    <NSectionTitle>The Market <span className="text-electric-blue">Shift</span></NSectionTitle>
                    <NCard>
                        <div className="space-y-4 text-base sm:text-lg text-text-secondary leading-snug">
                            <p>The men's health industry is transitioning from a reactive, one-size-fits-all model to a proactive, personalized, and performance-oriented approach. This shift is creating unprecedented demand for clinics that can offer sophisticated, data-driven treatments. However, the underlying technology has not kept pace, leaving a critical infrastructure gap.</p>
                            <p>Novalyte™ <span className="text-electric-blue">AI</span> fills this gap. We are not another clinic; we are the foundational technology layer that enables all clinics to operate at peak efficiency and efficacy. Our B2B SaaS model provides the <span className="text-electric-blue">AI</span>, data, and marketplace tools clinics need to scale, making us a critical enabler of the entire sector's growth.</p>
                        </div>
                    </NCard>
                </div>

                <div>
                    <NSectionTitle>Why Novalyte™ <span className="text-electric-blue">AI</span> Wins</NSectionTitle>
                    <NCard>
                        <ul className="list-disc list-inside text-base sm:text-lg text-text-secondary leading-snug space-y-3">
                            <li><span className="font-semibold text-text-white">Infrastructure-First Approach:</span> We are the indispensable operating system, not a competitor to clinics. Our success is tied to the success of our partners.</li>
                            <li><span className="font-semibold text-text-white">Proprietary Data Moat:</span> Every interaction on our platform generates anonymized data, continuously strengthening our <span className="text-electric-blue">AI</span> models and creating a powerful competitive advantage.</li>
                            <li><span className="font-semibold text-text-white">Network Effects:</span> As more clinics and vendors join, the value of our marketplace and the accuracy of our <span className="text-electric-blue">AI</span> recommendations grow exponentially for all participants.</li>
                            <li><span className="font-semibold text-text-white">Scalable SaaS Model:</span> Predictable, recurring revenue with high margins and low customer acquisition costs through our partner network.</li>
                        </ul>
                    </NCard>
                </div>
                
                 <div>
                    <NSectionTitle>Strategic <span className="text-electric-blue">Roadmap</span></NSectionTitle>
                    <NCard>
                        <div className="space-y-6">
                            <RoadmapItem quarter="Q4 2025" title="API Partner Program Launch" description="Enable third-party EMRs and software to integrate directly with the Novalyte data layer." />
                            <RoadmapItem quarter="Q1 2026" title="AI-Powered Inventory Automation" description="Launch predictive ordering for clinics based on treatment volume and supply chain data." />
                            <RoadmapItem quarter="Q3 2026" title="Expansion into New Verticals" description="Adapt the core platform for adjacent wellness markets, such as longevity and functional medicine." />
                            <RoadmapItem quarter="Q4 2026" title="Advanced Diagnostics Integration" description="Incorporate genetic and biomarker data into the AI engine for hyper-personalized treatment protocols." />
                        </div>
                    </NCard>
                </div>


                <div className="text-center pt-6">
                    <NButton>Contact Investor Relations</NButton>
                </div>
            </div>
        </PageShell>
    );
};

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { NButton } from '../../components/NButton';
import { NCard } from '../../components/NCard';
import { PageShell } from '../../layouts/PageShell';
import { NSectionTitle } from '../../components/NSectionTitle';
import NSectionSkeleton from '../../components/skeletons/NSectionSkeleton';

export const CorporateHomePage: React.FC = () => {
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
      const timer = setTimeout(() => setLoading(false), 400);
      return () => clearTimeout(timer);
    }, []);

    if (loading) return <NSectionSkeleton />;
    
    return (
        <PageShell>
            <NCard className="text-center bg-deep-graphite border-cold-steel p-6">
                <h1 className="font-ptsans text-3xl sm:text-4xl text-text-white font-bold m-0 mb-4 leading-snug">
                    Novalyte™ <span className="text-electric-blue">AI</span> - The <span className="text-electric-blue">Intelligent HealthTech</span> Infrastructure For The Modern Man
                </h1>
                <p className="text-base sm:text-lg text-text-secondary max-w-3xl mx-auto mb-8 leading-relaxed">
                    A complete AI platform that powers patient acquisition, real-time performance analytics, and data-driven therapeutic equipment management.
                </p>
                <NButton onClick={() => navigate('/platform')}>Explore Platform</NButton>
            </NCard>
            
            <div className="py-10">
                <NSectionTitle>Our Core <span className="text-electric-blue">Pillars</span></NSectionTitle>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <NCard>
                        <h3 className="font-ptsans text-xl sm:text-2xl text-text-white mb-4"><span className="text-electric-blue">AI</span> <span className="text-electric-blue">Diagnostics</span></h3>
                        <p className="text-base sm:text-lg text-text-secondary leading-snug">
                            Leverage proprietary models to analyze patient data, identify risk factors, and suggest personalized treatment pathways, enhancing clinical decision-making.
                        </p>
                    </NCard>
                    <NCard>
                        <h3 className="font-ptsans text-xl sm:text-2xl text-text-white mb-4">Marketplace <span className="text-electric-blue">Infrastructure</span></h3>
                        <p className="text-base sm:text-lg text-text-secondary leading-snug">
                            Access a verified ecosystem of equipment, supplements, and diagnostic tools, streamlining procurement with <span className="text-electric-blue">AI</span>-driven recommendations.
                        </p>
                    </NCard>
                    <NCard>
                        <h3 className="font-ptsans text-xl sm:text-2xl text-text-white mb-4">Real-Time Clinic <span className="text-electric-blue">Intelligence</span></h3>
                        <p className="text-base sm:text-lg text-text-secondary leading-snug">
                            Our LiveSync Engine provides dashboards with real-time KPIs, from patient flow to revenue cycles, enabling data-driven clinic management.
                        </p>
                    </NCard>
                </div>
            </div>
            
            <div className="py-10">
                <NSectionTitle>Why Novalyte™ <span className="text-electric-blue">AI</span> Exists</NSectionTitle>
                <NCard>
                    <div className="space-y-4 text-base sm:text-lg text-text-secondary leading-snug">
                        <p>
                            The men's health sector is expanding rapidly, yet clinics often operate with fragmented, legacy software that lacks the integrated intelligence needed for modern, personalized care. Practice owners are forced to juggle disparate systems for patient management, equipment procurement, and performance analytics, leading to operational inefficiencies and missed growth opportunities.
                        </p>
                        <p>
                            Novalyte™ <span className="text-electric-blue">AI</span> was built to solve this. We provide a unified infrastructure layer that injects <span className="text-electric-blue">AI</span>-powered insights into every facet of a clinic's operation. By connecting patient diagnostics, marketplace procurement, and real-time business intelligence, we empower clinics to deliver superior patient outcomes while scaling their business effectively.
                        </p>
                    </div>
                </NCard>
            </div>
        </PageShell>
    );
};
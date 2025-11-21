import React from 'react';
import { NCard } from '../../components/NCard';
import { NSectionTitle } from '../../components/NSectionTitle';
import { PageShell } from '../../layouts/PageShell';
import { VendorMiniCard } from '../../components/marketplace/VendorMiniCard';
import { vendors } from '../../data/vendors';

const PartnerCategoryCard: React.FC<{ title: React.ReactNode; description: string }> = ({ title, description }) => (
    <NCard>
        <h3 className="font-ptsans text-xl sm:text-2xl text-text-white mb-4">{title}</h3>
        <p className="text-base sm:text-lg text-text-secondary leading-snug">{description}</p>
    </NCard>
);

export const PartnersNetworkPage: React.FC = () => (
    <PageShell
        title={<>Novalyte™ <span className="text-electric-blue">AI</span> Partners <span className="text-electric-blue">Network</span></>}
        subtitle={<>A curated ecosystem of verified equipment suppliers, clinical innovators, and diagnostic labs integrated into the Novalyte™ <span className="text-electric-blue">AI</span> platform.</>}
    >
        <div className="space-y-12">
            <div>
                <NSectionTitle>Partner <span className="text-electric-blue">Categories</span></NSectionTitle>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <PartnerCategoryCard 
                        title={<>Equipment <span className="text-electric-blue">Manufacturers</span></>} 
                        description="Leading manufacturers of medical and wellness devices, providing clinics with direct access to the latest technology through our marketplace."
                    />
                    <PartnerCategoryCard 
                        title={<>Men’s Health <span className="text-electric-blue">Clinics</span></>} 
                        description="Forward-thinking clinics that leverage the Novalyte AI platform to enhance patient care, streamline operations, and drive growth."
                    />
                    <PartnerCategoryCard 
                        title={<>Diagnostic <span className="text-electric-blue">Labs</span></>} 
                        description="Certified labs offering specialized testing services, from hormone panels to genetic markers, with results integrated directly into our system."
                    />
                </div>
            </div>
            
            <div>
                <NSectionTitle>Vendor <span className="text-electric-blue">Spotlight</span></NSectionTitle>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {vendors.slice(0, 3).map(vendor => (
                        <VendorMiniCard key={vendor.id} vendor={vendor} />
                    ))}
                </div>
            </div>
        </div>
    </PageShell>
);
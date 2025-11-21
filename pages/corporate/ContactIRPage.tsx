import React from 'react';
import { NButton } from '../../components/NButton';
import { NCard } from '../../components/NCard';
import { NSectionTitle } from '../../components/NSectionTitle';
import { PageShell } from '../../layouts/PageShell';

export const ContactIRPage: React.FC = () => (
    <PageShell>
        <NSectionTitle>Contact Investor <span className="text-electric-blue">Relations</span></NSectionTitle>
        <NCard>
            <h3 className="font-ptsans text-2xl sm:text-3xl text-text-white mb-6">Submit an <span className="text-electric-blue">Inquiry</span></h3>
            <div className="flex flex-col gap-4">
                <input type="text" placeholder="Full Name" className="w-full bg-deep-graphite rounded-lg border border-cold-steel px-4 py-2 text-text-white placeholder:text-text-tertiary focus:border-electric-blue focus:outline-none" />
                <input type="text" placeholder="Company / Firm" className="w-full bg-deep-graphite rounded-lg border border-cold-steel px-4 py-2 text-text-white placeholder:text-text-tertiary focus:border-electric-blue focus:outline-none" />
                <textarea 
                    className="w-full h-32 bg-deep-graphite rounded-lg border border-cold-steel px-4 py-2 text-text-white placeholder:text-text-tertiary resize-none focus:border-electric-blue focus:outline-none" 
                    placeholder="Your Inquiry"
                ></textarea>
                <div className="self-start">
                    <NButton>Submit Inquiry</NButton>
                </div>
            </div>
        </NCard>
    </PageShell>
);
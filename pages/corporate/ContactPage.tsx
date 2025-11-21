import React from 'react';
import { NButton } from '../../components/NButton';
import { NCard } from '../../components/NCard';
import { NSectionTitle } from '../../components/NSectionTitle';
import { PageShell } from '../../layouts/PageShell';

export const ContactPage: React.FC = () => (
    <PageShell
        title={<>Contact <span className="text-electric-blue">Us</span></>}
        subtitle="We're building the future of men's health infrastructure. Let's connect."
    >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left side: Form */}
            <div className="lg:col-span-2">
                <NCard>
                    <h3 className="font-ptsans text-2xl sm:text-3xl text-text-white mb-6">Send a <span className="text-electric-blue">Message</span></h3>
                    <div className="flex flex-col gap-4">
                        <input type="text" placeholder="Your Name" className="w-full bg-deep-graphite rounded-lg border border-cold-steel px-4 py-2 text-text-white placeholder:text-text-tertiary focus:border-electric-blue" />
                        <input type="email" placeholder="Your Email" className="w-full bg-deep-graphite rounded-lg border border-cold-steel px-4 py-2 text-text-white placeholder:text-text-tertiary focus:border-electric-blue" />
                        <textarea placeholder="Message" className="w-full h-32 bg-deep-graphite rounded-lg border border-cold-steel px-4 py-2 text-text-white placeholder:text-text-tertiary resize-none focus:border-electric-blue"></textarea>
                        <div className="self-start">
                            <NButton>Send Message</NButton>
                        </div>
                    </div>
                </NCard>
            </div>

            {/* Right side: Contact Info */}
            <div className="space-y-6">
                <NCard>
                    <h3 className="font-ptsans text-xl text-text-white mb-4">Contact <span className="text-electric-blue">Information</span></h3>
                    <div className="space-y-2 text-text-secondary text-base">
                        <p><strong>Email:</strong> contact@novalyte.ai</p>
                        <p><strong>Address:</strong> [Placeholder St.], Palo Alto, CA</p>
                    </div>
                </NCard>
                <NCard>
                    <h3 className="font-ptsans text-xl text-text-white mb-4">Partner with Novalyte™ <span className="text-electric-blue">AI</span></h3>
                    <p className="text-text-secondary text-base leading-snug mb-4">
                        Are you a clinic, vendor, or technology provider? Join our ecosystem to accelerate growth.
                    </p>
                    <NButton>Become a Partner</NButton>
                </NCard>
            </div>
        </div>
    </PageShell>
);
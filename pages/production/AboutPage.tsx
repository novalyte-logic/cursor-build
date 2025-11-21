import React from 'react';
import { PageShell } from '../../layouts/PageShell';
import { NCard } from '../../components/NCard';
import { NSectionTitle } from '../../components/NSectionTitle';

export const AboutPage: React.FC = () => {
  return (
    <div style={{ background: '#000009' }}>
      <PageShell>
        <div className="text-center py-16 px-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            About Novalyte™ <span className="text-electric-blue">AI</span>
          </h1>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Novalyte™ AI is an intelligent health infrastructure platform designed to power the next generation of personalized men's healthcare. We provide the AI, data, and marketplace tools clinics need to scale, enabling them to operate at peak efficiency and efficacy.
          </p>
        </div>

        <div className="py-16 px-4">
          <div className="max-w-5xl mx-auto">
            <NSectionTitle>Our Purpose</NSectionTitle>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <NCard>
                <h3 className="text-2xl font-bold text-white mb-3">Our Mission</h3>
                <p className="text-text-secondary">
                  To build the foundational technology layer that empowers men's health clinics to deliver superior patient outcomes through data-driven insights and streamlined operations.
                </p>
              </NCard>
              <NCard>
                <h3 className="text-2xl font-bold text-white mb-3">Our Vision</h3>
                <p className="text-text-secondary">
                  To create a future where every clinical decision in men's health is informed by intelligent, real-time data, leading to a new standard of proactive and personalized care.
                </p>
              </NCard>
            </div>
          </div>
        </div>
      </PageShell>
    </div>
  );
};

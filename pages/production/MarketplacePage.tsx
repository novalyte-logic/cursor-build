import React from 'react';
import { PageShell } from '../../layouts/PageShell';
import { NCard } from '../../components/NCard';
import { NSectionTitle } from '../../components/NSectionTitle';

const MarketplaceCategoryCard: React.FC<{ title: string; description: string }> = ({ title, description }) => (
  <NCard className="text-center">
    <div className="w-20 h-20 bg-deep-graphite rounded-lg mx-auto mb-4 border border-cold-steel"></div>
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <p className="text-text-secondary text-sm">{description}</p>
  </NCard>
);

export const MarketplacePage: React.FC = () => {
  const categories = [
    { title: "AI-Powered Devices", description: "Cutting-edge equipment with embedded intelligence." },
    { title: "Advanced Diagnostics", description: "Tools for precise, data-driven patient assessment." },
    { title: "Analytics Modules", description: "Software to unlock insights from your clinic's data." },
  ];

  return (
    <div style={{ background: '#000009' }}>
      <PageShell>
        <div className="text-center py-16 px-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            The Novalyte™ <span className="text-electric-blue">Marketplace</span>
          </h1>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            An intelligent, integrated procurement layer that connects clinics with a verified network of vendors, powered by AI.
          </p>
        </div>

        <div className="py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <NSectionTitle>Explore Categories</NSectionTitle>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {categories.map((cat, index) => (
                <MarketplaceCategoryCard key={index} title={cat.title} description={cat.description} />
              ))}
            </div>
          </div>
        </div>
      </PageShell>
    </div>
  );
};

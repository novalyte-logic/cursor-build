import React from 'react';
import { PageShell } from '../../layouts/PageShell';
import { NCard } from '../../components/NCard';
import { NSectionTitle } from '../../components/NSectionTitle';

const MetricWidget: React.FC<{ title: string; value: string; }> = ({ title, value }) => (
    <NCard className="text-center">
        <p className="text-sm text-text-secondary mb-1">{title}</p>
        <p className="text-3xl font-bold text-electric-blue">{value}</p>
    </NCard>
);

export const HealthSystemPage: React.FC = () => {
  return (
    <div style={{ background: '#000009' }}>
      <PageShell>
          <div className="text-center py-16 px-4">
              <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Health System <span className="text-electric-blue">Console</span>
              </h1>
              <p className="text-lg text-text-secondary max-w-3xl mx-auto">
              A high-level overview of the Novalyte™ AI network health and performance metrics.
              </p>
          </div>

          <div className="py-16 px-4">
              <div className="max-w-5xl mx-auto">
                  <NSectionTitle>Live System Status</NSectionTitle>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      <MetricWidget title="Active Patients" value="1,280" />
                      <MetricWidget title="System Performance" value="99.9%"/>
                      <MetricWidget title="AI Inferences / sec" value="452" />
                  </div>
              </div>
          </div>
      </PageShell>
    </div>
  );
};

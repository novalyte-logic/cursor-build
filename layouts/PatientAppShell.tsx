import React from 'react';
import { Outlet } from 'react-router-dom';
import { PageShell } from './PageShell';
import { NSectionTitle } from '../components/NSectionTitle';
import { NCard } from '../components/NCard';

export const PatientAppShell: React.FC = () => (
    <PageShell>
      <NSectionTitle>Patient <span className="text-electric-blue">Portal</span></NSectionTitle>
      <NCard>
        <Outlet />
      </NCard>
    </PageShell>
);
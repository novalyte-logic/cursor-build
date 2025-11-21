import React from 'react';
import { Outlet } from 'react-router-dom';
import { PageShell } from './PageShell';
import { NSectionTitle } from '../components/NSectionTitle';

export const AssessmentContainer: React.FC = () => (
  <PageShell>
    <NSectionTitle>
      <span className="text-electric-blue">Assessment</span>
    </NSectionTitle>
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <Outlet />
    </div>
  </PageShell>
);
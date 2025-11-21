import React from 'react';
import { PageShell } from '../../layouts/PageShell';
import { NCard } from '../../components/NCard';
import { NSectionTitle } from '../../components/NSectionTitle';

const AdminDashboardPage: React.FC = () => {
  return (
    <PageShell>
      <NSectionTitle>Admin <span className="text-electric-blue">Dashboard</span></NSectionTitle>
      <NCard>
        <div className="p-16 text-center text-text-secondary">
          Placeholder for Admin Dashboard content.
        </div>
      </NCard>
    </PageShell>
  );
};

export default AdminDashboardPage;

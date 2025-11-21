import React from 'react';
import { useAuth } from '../../components/AuthContext';
import { NCard } from '../../components/NCard';
import { NButton } from '../../components/NButton';
import { PageShell } from '../../layouts/PageShell';
import { NSectionTitle } from '../../components/NSectionTitle';

export const LoginPage: React.FC = () => {
  const { login } = useAuth();

  return (
    <PageShell>
      <NSectionTitle><span className="text-electric-blue">Login</span></NSectionTitle>
      <NCard>
        <div className="p-4 text-center">
            <h3 className="font-ptsans text-xl text-text-white mb-6">Select a Role to Continue</h3>
            <div className="flex flex-wrap justify-center gap-4">
                <NButton onClick={() => login('patient')}>Login as Patient</NButton>
                <NButton onClick={() => login('clinic')}>Login as Clinic</NButton>
                <NButton onClick={() => login('vendor')}>Login as Vendor</NButton>
                <NButton onClick={() => login('admin')}>Login as Admin</NButton>
            </div>
        </div>
      </NCard>
    </PageShell>
  );
};
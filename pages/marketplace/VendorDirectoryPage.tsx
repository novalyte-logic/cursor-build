import React from 'react';
import { PageShell } from '../../layouts/PageShell';
import { CategoryNavBar } from '../../components/marketplace/CategoryNavBar';
import { VendorMiniCard } from '../../components/marketplace/VendorMiniCard';
import { vendors } from '../../data/vendors';

export const VendorDirectoryPage: React.FC = () => {
  return (
    <PageShell
      title={<>Vendor <span className="text-electric-blue">Directory</span></>}
      subtitle={<>Browse verified vendors and technology partners within the Novalyte™ <span className="text-electric-blue">AI</span> ecosystem.</>}
    >
      <CategoryNavBar />
      <main className="py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {vendors.map(vendor => (
            <VendorMiniCard key={vendor.name} vendor={vendor} />
          ))}
        </div>
      </main>
    </PageShell>
  );
};
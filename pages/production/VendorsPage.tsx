import React from 'react';
import { PageShell } from '../../layouts/PageShell';
import { NCard } from '../../components/NCard';

const VendorRow: React.FC<{ name: string; category: string; status: string }> = ({ name, category, status }) => (
  <div className="grid grid-cols-3 gap-4 items-center px-6 py-4 border-b border-cold-steel last:border-b-0">
    <p className="text-white font-medium">{name}</p>
    <p className="text-text-secondary">{category}</p>
    <p className={`font-semibold ${status === 'Verified' ? 'text-green-400' : 'text-yellow-400'}`}>{status}</p>
  </div>
);

export const VendorsPage: React.FC = () => {
  const vendors = [
    { name: "Elite MedTech", category: "Diagnostics", status: "Verified" },
    { name: "BioRegen Labs", category: "Regenerative Devices", status: "Verified" },
    { name: "CryoMax Systems", category: "Recovery", status: "Verified" },
    { name: "Titan Labs", category: "Supplements", status: "Pending" },
  ];

  return (
    <div style={{ background: '#000009' }}>
      <PageShell>
        <div className="text-center py-16 px-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Our <span className="text-electric-blue">Vendors</span>
          </h1>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            A curated ecosystem of verified equipment suppliers, clinical innovators, and diagnostic labs.
          </p>
        </div>
        
        <div className="py-16 px-4 max-w-4xl mx-auto">
          <NCard className="overflow-hidden p-0">
            <div className="grid grid-cols-3 gap-4 bg-deep-graphite px-6 py-3 text-sm font-bold text-text-secondary uppercase tracking-wider">
              <h3>Vendor Name</h3>
              <h3>Category</h3>
              <h3>Status</h3>
            </div>
            <div>
              {vendors.map((vendor, index) => (
                <VendorRow key={index} {...vendor} />
              ))}
            </div>
          </NCard>
        </div>
      </PageShell>
    </div>
  );
};

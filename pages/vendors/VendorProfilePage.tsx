import React from 'react';
import VendorInfoPanel from "../../components/vendors/VendorInfoPanel";
import VendorBadge from "../../components/vendors/VendorBadge";

export default function VendorProfilePage() {
  return (
    <div className="max-w-2xl mx-auto py-10 px-4">
      <h1 className="text-white text-xl font-semibold mb-6">Vendor Profile</h1>

      <VendorInfoPanel title="Business Info">
        <p className="text-text-secondary text-xs mb-3">Business Name: Placeholder Vendor</p>
        <VendorBadge label="Pending" />
      </VendorInfoPanel>
    </div>
  );
}
import React from 'react';
import VendorMetricsTile from "../../components/vendors/VendorMetricsTile";
import VendorInfoPanel from "../../components/vendors/VendorInfoPanel";

export default function VendorDashboardHomePage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h1 className="text-white text-2xl font-semibold mb-8">Vendor Dashboard</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <VendorMetricsTile label="Products" value="12" />
        <VendorMetricsTile label="Monthly Views" value="4,312" />
        <VendorMetricsTile label="Impressions" value="18.4K" />
        <VendorMetricsTile label="Status" value="Pending" />
      </div>

      <VendorInfoPanel title="Business Information">
        <p className="text-text-secondary text-xs">Placeholder vendor details...</p>
      </VendorInfoPanel>
    </div>
  );
}
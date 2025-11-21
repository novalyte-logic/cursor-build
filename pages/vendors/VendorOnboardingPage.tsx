import React from 'react';
import { Link } from 'react-router-dom';
import VendorWizardStep from "../../components/vendors/VendorWizardStep";
import VendorFormField from "../../components/vendors/VendorFormField";

export default function VendorOnboardingPage() {
  return (
    <div className="max-w-2xl mx-auto py-10 px-4">
      <h1 className="text-white text-2xl font-semibold mb-6">
        Vendor Onboarding
      </h1>

      <VendorWizardStep title="Business Information">
        <VendorFormField label="Business Name" placeholder="Example: Alpha Clinic Supplies" />
        <VendorFormField label="Email" placeholder="contact@example.com" />
        <VendorFormField label="Phone" placeholder="+1 (555) 000-0000" />
      </VendorWizardStep>

      <VendorWizardStep title="Business Details">
        <VendorFormField label="Industry Category" placeholder="Select..." />
        <VendorFormField label="Primary Products" placeholder="IV kits, Cryo equipment, etc." />
      </VendorWizardStep>

      <VendorWizardStep title="Verification (UI Only)">
        <VendorFormField label="Upload Business Document" placeholder="(Placeholder)" />
      </VendorWizardStep>

      <Link
        to="/vendors/onboarding-success"
        className="block text-center mt-6 bg-electric-blue text-black py-3 rounded-xl font-bold hover:bg-hover-blue transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue focus-visible:ring-offset-0"
      >
        Submit Onboarding
      </Link>
    </div>
  );
}
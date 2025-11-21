import React from 'react';
import { Link } from 'react-router-dom';
import VendorStatusCard from "../../components/vendors/VendorStatusCard";

export default function VendorOnboardingSuccessPage() {
  return (
    <div className="max-w-lg mx-auto py-20 text-center px-4">
      <VendorStatusCard status="Pending Review" />
      <p className="text-text-secondary text-xs mt-4">
        Our team will review your submission. (UI only)
      </p>
      <Link to="/vendors/dashboard" className="text-electric-blue text-sm mt-6 block hover:underline">
        Go to Vendor Dashboard
      </Link>
    </div>
  );
}
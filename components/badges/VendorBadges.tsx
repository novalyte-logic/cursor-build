import React from 'react';
import NBadge from "./NBadge";
import type { Vendor } from '../../data/vendors';

export default function VendorBadges({ vendor }: { vendor: Vendor }) {
  const hasBadges = vendor.isVerified || vendor.isTopRated || vendor.isPartner;
  
  if (!hasBadges) {
      return null;
  }

  return (
    <div className="flex flex-wrap items-center gap-2 mt-2">
      {vendor.isVerified && <NBadge label="Verified Vendor" type="verified" />}
      {vendor.isTopRated && <NBadge label="Top Rated" type="premium" />}
      {vendor.isPartner && <NBadge label="Partner Clinic" type="default" />}
    </div>
  );
}

import React from 'react';
import NBadge from "./NBadge";
import type { Product } from '../../data/products';

export default function ProductBadges({ product }: { product: Product }) {
  const hasBadges = product.isAIRecommended || product.isPremium || product.isTrending || product.isNew;

  if (!hasBadges) {
    return null;
  }
  
  return (
    <div className="flex flex-wrap items-center gap-2 mt-2">
      {product.isAIRecommended && <NBadge label="AI-Verified" type="ai" />}
      {product.isPremium && <NBadge label="Premium" type="premium" />}
      {product.isTrending && <NBadge label="Trending" type="trending" />}
      {product.isNew && <NBadge label="New Arrival" type="new" />}
    </div>
  );
}

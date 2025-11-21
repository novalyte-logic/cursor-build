import React from 'react';
import { formatPrice } from "../../lib/formatPrice";

export default function PriceCompare({ price, msrp }: { price: number, msrp?: number }) {
  const hasDiscount = msrp && msrp > price;
  const savings = hasDiscount ? msrp - price : 0;

  return (
    <div className="bg-deep-graphite border border-cold-steel rounded-xl p-5 mt-6">
      <h3 className="text-xl font-semibold text-text-white mb-3">
        Pricing Overview
      </h3>

      <div className="flex items-center gap-4">
        <span className="text-2xl font-bold text-electric-blue">
          {formatPrice(price)}
        </span>

        {hasDiscount && (
          <span className="text-base line-through text-text-secondary">
            {formatPrice(msrp)}
          </span>
        )}
      </div>

      {hasDiscount && (
        <p className="text-green-400 text-sm mt-2">
          Savings: {formatPrice(savings)}
        </p>
      )}
    </div>
  );
}

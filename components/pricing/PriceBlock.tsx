import React from 'react';
import { formatPrice } from "../../lib/formatPrice";

export default function PriceBlock({ price, msrp }: { price: number, msrp?: number }) {
  const hasDiscount = msrp && msrp > price;
  const savings = hasDiscount ? msrp - price : 0;

  return (
    <div className="mt-3 space-y-1">
      <div className="flex items-center gap-3">
        <span className="text-lg font-semibold text-electric-blue">
          {formatPrice(price)}
        </span>

        {hasDiscount && (
          <span className="text-sm line-through text-text-secondary">
            {formatPrice(msrp)}
          </span>
        )}
      </div>

      {hasDiscount && (
        <span className="text-xs text-green-400">
          You save {formatPrice(savings)}
        </span>
      )}
    </div>
  );
}

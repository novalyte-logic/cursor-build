import React from 'react';
import RiskTag from './RiskTag';

interface ProductIntelCardProps {
  name: string;
}

// FIX: Converted to a const with React.FC type to correctly handle React-specific props like `key` and resolve type errors when used in lists.
const ProductIntelCard: React.FC<ProductIntelCardProps> = ({ name }) => {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-5 h-full flex flex-col">
      <p className="text-white text-sm font-semibold mb-2">{name}</p>

      <p className="text-text-secondary text-[11px] mb-3">
        AI-generated market intelligence for this product.
      </p>

      <div className="flex justify-between mb-2">
        <span className="text-text-secondary text-xs">Demand Score</span>
        <span className="text-electric-blue text-xs font-bold">87%</span>
      </div>

      <div className="w-full h-2 bg-[#1A1B20] rounded-full border border-cold-steel/50">
        <div className="h-full bg-electric-blue rounded-full" style={{ width: "87%" }}></div>
      </div>

      <div className="mt-auto pt-4 flex gap-2 flex-wrap">
        <span className="px-3 py-1 bg-[#1A1B20] text-text-secondary text-[10px] rounded-lg border border-cold-steel">
          Trending ↑
        </span>
        <RiskTag label="Low Supply" level="low" />
      </div>
    </div>
  );
}

export default ProductIntelCard;

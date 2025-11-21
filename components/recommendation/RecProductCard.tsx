import React from 'react';
import RecRankBadge from "./RecRankBadge";
import RecConfidenceBar from "./RecConfidenceBar";
import RecReasonBlurb from "./RecReasonBlurb";
import RecSignalPulse from "./RecSignalPulse";

interface ProductRecommendation {
  name: string;
  price: number;
  image: string;
  rank: number;
  confidence: number;
  reason: string;
}

interface RecProductCardProps {
  product: ProductRecommendation;
}

// FIX: Changed component to be typed with React.FC to correctly handle React's special `key` prop, resolving the type error when used in a list.
const RecProductCard: React.FC<RecProductCardProps> = ({ product }) => {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-5 relative">
      <RecRankBadge rank={product.rank} />

      <div className="w-full h-32 bg-deep-graphite rounded-lg mt-4">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover rounded-lg" />
      </div>


      <p className="text-white text-sm font-semibold mt-3 truncate">{product.name}</p>

      <p className="text-electric-blue text-xs font-bold mt-1">${product.price.toLocaleString()}</p>

      <div className="mt-3">
        <span className="text-text-secondary text-[11px] mb-1 block">AI Confidence</span>
        <RecConfidenceBar value={product.confidence} />
      </div>

      <div className="mt-3">
        <RecReasonBlurb reason={product.reason} />
      </div>

      <div className="absolute top-4 right-4">
        <RecSignalPulse />
      </div>
    </div>
  );
};

export default RecProductCard;

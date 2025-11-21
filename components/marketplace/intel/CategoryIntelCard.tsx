import React from 'react';

interface CategoryIntelCardProps {
  title: string;
}

// FIX: Converted to a const with React.FC type to correctly handle React-specific props like `key` and resolve type errors when used in lists.
const CategoryIntelCard: React.FC<CategoryIntelCardProps> = ({ title }) => {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-6 h-full">
      <p className="text-white font-semibold text-sm">{title}</p>

      <p className="text-text-secondary text-[11px] mt-2">
        AI-driven category insights for marketplace strategy.
      </p>

      <ul className="mt-3 text-xs text-text-secondary space-y-1">
        <li>• <span className="font-semibold text-text-white">Top Trending Product:</span> Cryotherapy Pod X1</li>
        <li>• <span className="font-semibold text-text-white">Average Price:</span> $12,450</li>
        <li>• <span className="font-semibold text-text-white">Buyer Segment:</span> Performance & Recovery Clinics</li>
        <li>• <span className="font-semibold text-text-white">Supply/Demand:</span> <span className="text-yellow-400">Moderate Constraint</span></li>
      </ul>
    </div>
  );
}

export default CategoryIntelCard;

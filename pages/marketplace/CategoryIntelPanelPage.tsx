import React from 'react';
import CategoryIntelCard from "../../components/marketplace/intel/CategoryIntelCard";
import HeatmapBar from '../../components/marketplace/intel/HeatmapBar';
import InsightBlurb from '../../components/marketplace/intel/InsightBlurb';
import { categories as allCategories } from '../../data/categories';

export default function CategoryIntelPanelPage() {
  const categories = allCategories.map(c => c.name);

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h1 className="text-white text-2xl font-semibold mb-2">Category Intelligence Panel</h1>
       <p className="text-text-secondary text-sm mb-6">AI-driven analysis of marketplace category performance.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {categories.map((c, i) => (
          <CategoryIntelCard key={i} title={c} />
        ))}
      </div>
       <div className="mt-10 bg-[#0F1014] border border-cold-steel rounded-xl p-6">
          <h2 className="text-white text-xl font-semibold mb-4">General Marketplace Trends</h2>
          <div className="space-y-4">
            <HeatmapBar />
            <InsightBlurb text="Clinics in urban areas are adopting regenerative devices 25% faster than those in suburban locations."/>
          </div>
       </div>
    </div>
  );
}
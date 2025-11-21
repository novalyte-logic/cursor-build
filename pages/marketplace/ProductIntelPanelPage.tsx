import React from 'react';
import ProductIntelCard from "../../components/marketplace/intel/ProductIntelCard";
import InsightBlurb from "../../components/marketplace/intel/InsightBlurb";

export default function ProductIntelPanelPage() {
  const mockProducts = ["Cryotherapy Pod X1", "Advanced IV Therapy Pump", "Pro Red Light Panel", "Laser Hair Restoration Device", "Hormone Analyzer Pro", "Acoustic Wave Device"];

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h1 className="text-white text-2xl font-semibold mb-2">Product Intelligence Panel</h1>
      <p className="text-text-secondary text-sm mb-6">AI-driven analytics for strategic product decisions.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockProducts.map((name, i) => (
          <ProductIntelCard key={i} name={name} />
        ))}
      </div>

      <div className="mt-10">
        <h2 className="text-white text-xl font-semibold mb-4">Market-Wide Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InsightBlurb text="Demand for non-invasive recovery devices is up 18% quarter-over-quarter, driven by performance clinics." />
          <InsightBlurb text="Price sensitivity is decreasing for diagnostic tools with proven ROI, allowing for higher margins." />
        </div>
      </div>
    </div>
  );
}
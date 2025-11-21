import React from "react";
import type { Product } from '../../data/products';

const renderSection = (title: React.ReactNode, specs?: { [key: string]: any }) => {
  if (!specs || Object.keys(specs).length === 0) return null;

  return (
    <div>
      <h3 className="text-xl sm:text-2xl font-semibold text-text-white mb-3">{title}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-y-3 text-base sm:text-lg">
        {Object.entries(specs).map(([key, value]) => {
          if (!value) return null;

          return (
            <React.Fragment key={key}>
              <div className="text-text-secondary capitalize">
                {key.replace(/([A-Z])/g, " $1")}
              </div>
              <div className="text-text-white">{value}</div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export const ProductSpecsPanel: React.FC<{ product: Product }> = ({ product }) => {
  const specs = product.specs || {};

  const hasSpecs = Object.values(specs).some(group => group && Object.keys(group).length > 0);
  if (!hasSpecs) {
    return null;
  }

  return (
    <div className="bg-deep-graphite border border-cold-steel rounded-xl p-6 space-y-6 shadow-[0_0_20px_rgba(0,0,0,0.15)]">
      {renderSection(<>Core <span className="text-electric-blue">Specifications</span></>, specs.core)}
      {renderSection(<><span className="text-electric-blue">Certifications</span></>, specs.certifications)}
      {renderSection(<><span className="text-electric-blue">Dimensions</span> & Power</>, specs.dimensions)}
      {renderSection(<>Clinical <span className="text-electric-blue">Use Cases</span></>, specs.useCases)}
      {renderSection(<><span className="text-electric-blue">Compatibility</span></>, specs.compatibility)}
      {renderSection(<><span className="text-electric-blue">Warranty</span></>, specs.warranty)}
      {renderSection(<>Shipping & <span className="text-electric-blue">Installation</span></>, specs.delivery)}
      {renderSection(<><span className="text-electric-blue">AI</span>-Ready <span className="text-electric-blue">Score</span></>, specs.aiScore)}
    </div>
  );
};
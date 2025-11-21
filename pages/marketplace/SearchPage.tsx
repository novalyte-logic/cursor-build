import React, { useState, useEffect } from 'react';
import { products } from '../../data/products';
import { ProductCard } from '../../components/ProductCard';
import { NCard } from '../../components/NCard';
import { NButton } from '../../components/NButton';
import { CategoryNavBar } from '../../components/marketplace/CategoryNavBar';
import { emitEvent } from '../../lib/events';
import { generateRecommendations } from "../../lib/recommendationEngine";
import { placeholderSignals } from "../../data/aiSignals";
import { vendors } from '../../data/vendors';
import NProductGridSkeleton from '../../components/skeletons/NProductGridSkeleton';

export const SearchPage: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const searchTerm = "therapy";
  const searchResults = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const resultCount = searchResults.length;
  const reco = generateRecommendations(placeholderSignals, products, vendors);

  useEffect(() => {
      const timer = setTimeout(() => setLoading(false), 400);
      return () => clearTimeout(timer);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    emitEvent("search_query", { query: searchTerm });
  };
  
  if (loading) return (
    <div>
        <CategoryNavBar />
        <NProductGridSkeleton />
    </div>
  );

  return (
    <div>
      <CategoryNavBar />
      <div className="p-6 sm:p-8">
        {/* Section 1: Page Header */}
        <div className="pb-4 mb-6 border-b border-cold-steel">
          <h1 className="text-3xl sm:text-4xl font-ptsans text-text-white">Marketplace <span className="text-electric-blue">Search</span></h1>
          <p className="text-text-secondary mt-1 text-base sm:text-lg">Find equipment, diagnostics, and solutions</p>
        </div>

        {/* Section 2: Search Input */}
        <form className="mb-6" onSubmit={handleSearchSubmit}>
          <input
            type="search"
            defaultValue={searchTerm}
            placeholder="Search the marketplace…"
            className="w-full bg-deep-graphite rounded-lg border border-cold-steel px-4 py-2 text-text-white placeholder:text-text-tertiary focus:border-electric-blue focus:ring-0 focus:outline-none transition-all"
          />
        </form>

        {/* Section 3 & 4: Results Summary & Grid */}
        {resultCount > 0 ? (
          <>
            {/* Results Summary */}
            <div className="mb-6">
              <p className="text-text-secondary text-base">
                Showing <span className="text-text-white font-medium">{resultCount}</span> results for ‘<span className="text-text-white font-medium">{searchTerm}</span>’
              </p>
            </div>

            {/* Results Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {searchResults.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>
          </>
        ) : (
          /* Empty State */
          <NCard>
            <div className="text-center p-6">
              <h3 className="text-2xl sm:text-3xl font-ptsans text-text-white mb-2">No results <span className="text-electric-blue">found</span></h3>
              <p className="text-text-secondary mb-6 text-base sm:text-lg">Try a different keyword or browse categories</p>
              <NButton>Browse All Categories</NButton>
            </div>
          </NCard>
        )}

        {/* AI-Powered Search Boosters */}
        <div className="mt-12">
            <h2 className="text-2xl sm:text-3xl font-ptsans text-text-white mb-6"><span className="text-electric-blue">AI</span>-Powered Search Boosters (Placeholder)</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {reco.recommendedProducts.slice(0, 3).map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        onCardClick={() => emitEvent("recommended_click", { productId: product.id })}
                    />
                ))}
            </div>
        </div>

      </div>
    </div>
  );
};

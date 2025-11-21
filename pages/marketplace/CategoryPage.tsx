import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { categories } from '../../data/categories';
import { products, recommendedForMenProductIds } from '../../data/products';
import { vendors } from '../../data/vendors';
import { ProductCard } from '../../components/ProductCard';
import { VendorMiniCard } from '../../components/marketplace/VendorMiniCard';
import { NCard } from '../../components/NCard';
import { CategoryNavBar } from '../../components/marketplace/CategoryNavBar';
import { MarketplaceFilters } from '../../components/marketplace/MarketplaceFilters';
import { emitEvent } from '../../lib/events';
import { generateRecommendations } from "../../lib/recommendationEngine";
import { placeholderSignals } from "../../data/aiSignals";
import NProductGridSkeleton from '../../components/skeletons/NProductGridSkeleton';
import CategoryIntelCard from '../../components/marketplace/intel/CategoryIntelCard';
import InsightBlurb from '../../components/marketplace/intel/InsightBlurb';
import TrendSignal from '../../components/marketplace/intel/TrendSignal';

export const CategoryPage: React.FC = () => {
    const [loading, setLoading] = useState(true);
    const { categoryName } = useParams<{ categoryName: string }>();

    // Decode URI component and find the category
    const decodedCategoryName = categoryName ? decodeURIComponent(categoryName) : undefined;
    const activeCategory = categories.find(c => c.name === decodedCategoryName);
    const reco = generateRecommendations(placeholderSignals, products, vendors);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 400);
        return () => clearTimeout(timer);
    }, [categoryName]);

    useEffect(() => {
        if (activeCategory) {
            emitEvent("category_view", { category: activeCategory.name });
        }
    }, [activeCategory]);
    
    if (loading) return (
        <div>
            <CategoryNavBar />
            <NProductGridSkeleton />
        </div>
    );

    if (!activeCategory) {
        return (
            <div>
                <CategoryNavBar />
                <div className="p-8">
                    <NCard className="text-center p-6">
                        <h1 className="text-2xl sm:text-3xl font-ptsans text-text-white">Category not <span className="text-electric-blue">found.</span></h1>
                        <p className="text-text-secondary mt-2 text-base sm:text-lg">The category you are looking for does not exist.</p>
                    </NCard>
                </div>
            </div>
        );
    }
    
    const filteredProducts = products.filter(p => p.category === activeCategory.name);
    const productCount = filteredProducts.length;
    const featuredVendors = vendors.filter(v => v.categories.includes(activeCategory.name)).slice(0, 4);
    const recommendedProducts = products.filter(p => p.isAIRecommended && p.category === activeCategory.name).slice(0, 4);

    return (
        <div>
            <CategoryNavBar />
            <div className="p-6 sm:p-8">
                {/* Top Section - Category Title */}
                <div className="mb-8">
                    <h1 className="text-3xl sm:text-4xl font-ptsans font-bold text-text-white">{activeCategory.name}</h1>
                    <p className="text-text-secondary mt-1 text-base sm:text-lg">Showing {productCount} products</p>
                    <p className="text-text-secondary text-xs mt-4">
                      Some items in this category are temporary AI-generated placeholders to visualize marketplace inventory.
                    </p>
                </div>

                 {/* AI Category Insights */}
                <div className="mb-12">
                    <h2 className="text-2xl sm:text-3xl font-ptsans text-text-white mb-6"><span className="text-electric-blue">AI</span> Category Insights</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <CategoryIntelCard title={`${activeCategory.name} Overview`} />
                        <div className="space-y-4">
                          <InsightBlurb text="AI predicts a 15% growth in this category over the next quarter, driven by new clinic adoption." />
                          <TrendSignal trend="up" label="12% search volume increase" />
                        </div>
                    </div>
                </div>

                {/* Featured Vendors */}
                {featuredVendors.length > 0 && (
                    <div className="mb-12">
                        <h2 className="text-2xl sm:text-3xl font-ptsans text-text-white mb-6">Featured <span className="text-electric-blue">Vendors</span></h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {featuredVendors.map(vendor => <VendorMiniCard key={vendor.id} vendor={vendor} />)}
                        </div>
                    </div>
                )}


                {/* Main Layout (2-Column) */}
                <div className="flex flex-col lg:flex-row gap-8 items-start">
                    {/* Left: Filter Sidebar */}
                    <div className="w-full lg:w-72 lg:flex-shrink-0">
                         <MarketplaceFilters />
                    </div>

                    {/* Right: Product Grid */}
                    <main className="flex-1">
                        {filteredProducts.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                {filteredProducts.map(product => (
                                    <ProductCard
                                        key={product.id}
                                        product={product}
                                    />
                                ))}
                            </div>
                        ) : (
                            <NCard>
                                <div className="text-center p-6 text-text-secondary">
                                    <p className="text-base sm:text-lg">No products found in this category.</p>
                                </div>
                            </NCard>
                        )}
                    </main>
                </div>
                
                {/* Top AI Recommendations for This Category */}
                {recommendedProducts.length > 0 && (
                    <div className="mt-12">
                        <h2 className="text-2xl sm:text-3xl font-ptsans text-text-white mb-6">Top <span className="text-electric-blue">AI</span> Recommendations for This Category</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {recommendedProducts.map(product => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    onCardClick={() => emitEvent("recommended_click", { productId: product.id, context: 'category_page' })}
                                />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
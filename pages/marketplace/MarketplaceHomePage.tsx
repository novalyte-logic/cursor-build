import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ProductCard } from '../../components/ProductCard';
import { products, recommendedForMenProductIds } from '../../data/products';
import { categories } from '../../data/categories';
import { vendors } from '../../data/vendors';
import { VendorMiniCard } from '../../components/marketplace/VendorMiniCard';
import { CategoryNavBar } from '../../components/marketplace/CategoryNavBar';
import { emitEvent } from '../../lib/events';
import { generateRecommendations } from "../../lib/recommendationEngine";
import { placeholderSignals } from "../../data/aiSignals";
import NProductGridSkeleton from '../../components/skeletons/NProductGridSkeleton';
import { NCard } from '../../components/NCard';
import { NButton } from '../../components/NButton';

const CategoryCard: React.FC<{ name: string; onClick: () => void }> = ({ name, onClick }) => (
    <div 
      onClick={onClick}
      className="bg-deep-graphite border border-cold-steel rounded-xl p-6 text-center text-text-secondary hover:bg-[#1A1A1F] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue shadow-[0_0_20px_rgba(0,0,0,0.15)]"
    >
        <div className="mx-auto w-12 h-12 bg-obsidian-smoke rounded-lg mb-4"></div>
        <h3 className="font-medium text-text-white text-lg">{name}</h3>
    </div>
);

export const MarketplaceHomePage: React.FC = () => {
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const trendingProducts = products.filter(p => p.isTrending).slice(0, 3);
    const recommendedProducts = products.filter(p => recommendedForMenProductIds.includes(p.id));
    const featuredVendors = vendors.slice(0, 6);
    const reco = generateRecommendations(placeholderSignals, products, vendors);
    const aiGeneratedProducts = products.filter(p => p.aiGenerated);

    useEffect(() => {
      const timer = setTimeout(() => setLoading(false), 400);
      return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
      emitEvent("category_view", { category: "homepage" });
    }, []);

    const handleCategoryClick = (categoryName: string) => {
        emitEvent("category_view", { category: categoryName });
        navigate(`/marketplace/category/${encodeURIComponent(categoryName)}`);
    };
    
    if (loading) return <NProductGridSkeleton />;

    return (
        <div>
            <CategoryNavBar />
            <div className="p-6 sm:p-8 space-y-12">
                {/* Section 1: Hero Banner */}
                <section className="bg-deep-graphite border border-cold-steel rounded-xl p-6 text-center shadow-[0_0_20px_rgba(0,0,0,0.15)]">
                    <h1 className="text-3xl sm:text-4xl font-ptsans font-bold text-text-white">Novalyte™ <span className="text-electric-blue">AI</span> <span className="text-electric-blue">Marketplace</span></h1>
                    <p className="text-text-secondary max-w-2xl mx-auto mt-3 mb-6 text-base sm:text-lg">
                        Equipment, Technology, and Solutions for Modern Men’s Health Clinics
                    </p>
                    <div className="max-w-xl mx-auto">
                        <input
                            type="search"
                            placeholder="Search for products, vendors, or solutions..."
                            className="w-full bg-deep-graphite rounded-lg border border-cold-steel px-4 py-2 text-text-white placeholder:text-text-tertiary focus:border-electric-blue transition-all"
                        />
                    </div>
                    <div className="flex justify-center gap-3 mt-4">
                        <button className="text-xs px-4 py-1.5 bg-obsidian-smoke border border-cold-steel rounded-full text-text-secondary hover:border-electric-blue hover:text-text-white transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue focus-visible:ring-offset-0">IV Therapy</button>
                        <button className="text-xs px-4 py-1.5 bg-obsidian-smoke border border-cold-steel rounded-full text-text-secondary hover:border-electric-blue hover:text-text-white transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue focus-visible:ring-offset-0">Diagnostics</button>
                        <button className="text-xs px-4 py-1.5 bg-obsidian-smoke border border-cold-steel rounded-full text-text-secondary hover:border-electric-blue hover:text-text-white transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue focus-visible:ring-offset-0">Software</button>
                    </div>
                </section>

                {/* Section 2: Featured Categories */}
                <section>
                    <h2 className="text-2xl sm:text-3xl font-ptsans text-text-white mb-6">Featured <span className="text-electric-blue">Categories</span></h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                        {categories.map(category => (
                            <CategoryCard 
                                key={category.id} 
                                name={category.name}
                                onClick={() => handleCategoryClick(category.name)}
                            />
                        ))}
                    </div>
                </section>

                {/* Section 3: Trending Products */}
                <section>
                    <h2 className="text-2xl sm:text-3xl font-ptsans text-text-white mb-6">Trending <span className="text-electric-blue">Products</span></h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {trendingProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </section>
                
                <section>
                  <h2 className="text-white text-xl font-semibold mb-4">
                    AI-Generated Marketplace Expansion
                  </h2>
                  <p className="text-text-secondary text-xs mb-6">
                    These items were automatically generated by Novalyte™ AI to simulate marketplace inventory.
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {aiGeneratedProducts.slice(0, 8).map(product => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                </section>

                <section>
                    <h2 className="text-2xl sm:text-3xl font-ptsans text-text-white mb-6">
                        <span className="text-electric-blue">AI</span> Recommendations
                    </h2>
                    <NCard className="cursor-pointer hover:bg-[#1A1A1F] transition-colors" onClick={() => navigate('/recommendations')}>
                        <h3 className="text-xl font-semibold text-text-white mb-2">Discover Your Personalized Suggestions</h3>
                        <p className="text-text-secondary text-sm mb-4">Our AI has analyzed your activity to find products and equipment that best fit your clinic's needs. Explore your recommendations now.</p>
                        <NButton>View Recommendations</NButton>
                    </NCard>
                </section>

                 {/* Section: AI Analysis */}
                <section>
                    <h2 className="text-2xl sm:text-3xl font-ptsans text-text-white mb-6"><span className="text-electric-blue">AI</span> Personalization Analysis</h2>
                     <div className="bg-deep-graphite border border-cold-steel rounded-xl p-6">
                        <p className="text-text-secondary">Based on your activity, the <span className="text-electric-blue">AI</span> has identified the following key interests:</p>
                        <div className="flex flex-wrap gap-2 mt-3">
                            {reco.analysis.tags.map(tag => (
                                <span key={tag} className="text-xs px-3 py-1 bg-obsidian-smoke border border-cold-steel rounded-full text-electric-blue">{tag}</span>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Section: Recommended for You */}
                <section>
                    <h2 className="text-2xl sm:text-3xl font-ptsans text-text-white mb-6"><span className="text-electric-blue">Recommended</span> for You</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {recommendedProducts.slice(0, 8).map(product => (
                            <ProductCard 
                                key={product.id} 
                                product={product} 
                                onCardClick={() => emitEvent("recommended_click", { productId: product.id })}
                            />
                        ))}
                    </div>
                </section>

                {/* Section 4: Trusted Men’s Brands */}
                <section>
                    <h2 className="text-2xl sm:text-3xl font-ptsans text-text-white mb-6">Trusted Men’s <span className="text-electric-blue">Brands</span></h2>
                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {featuredVendors.map(vendor => (
                            <VendorMiniCard key={vendor.id} vendor={vendor} />
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
};
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../../data/products';
import { vendors } from '../../data/vendors';
import { ProductCard } from '../../components/ProductCard';
import { NCard } from '../../components/NCard';
import { CategoryNavBar } from '../../components/marketplace/CategoryNavBar';
import { ProductSpecsPanel } from '../../components/marketplace/ProductSpecsPanel';
import { emitEvent } from '../../lib/events';
import { generateRecommendations } from "../../lib/recommendationEngine";
import { placeholderSignals } from "../../data/aiSignals";
import NSectionSkeleton from '../../components/skeletons/NSectionSkeleton';
import ProductBadges from '../../components/badges/ProductBadges';
import PriceCompare from '../../components/pricing/PriceCompare';
import ProductIntelCard from '../../components/marketplace/intel/ProductIntelCard';
import InsightBlurb from '../../components/marketplace/intel/InsightBlurb';
import HeatmapBar from '../../components/marketplace/intel/HeatmapBar';
import TrendSignal from '../../components/marketplace/intel/TrendSignal';

export const ProductDetailPage: React.FC = () => {
    const [loading, setLoading] = useState(true);
    const { id } = useParams<{ id: string }>();
    const product = products.find((p) => p.id === id);
    const vendor = product ? vendors.find(v => v.id === product.vendorId) : undefined;
    const reco = generateRecommendations(placeholderSignals, products, vendors);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 400);
        return () => clearTimeout(timer);
    }, [id]);

    useEffect(() => {
        if (product) {
            emitEvent("product_view", { productId: product.id });
        }
    }, [product]);

    if (loading) return (
        <div>
            <CategoryNavBar />
            <div className="p-6 sm:p-8"><NSectionSkeleton /></div>
        </div>
    );

    if (!product || !vendor) {
        return (
            <div>
                <CategoryNavBar />
                <div className="p-8">
                    <NCard className="text-center p-6">
                        <h1 className="text-2xl sm:text-3xl font-ptsans text-text-white">Product not <span className="text-electric-blue">found.</span></h1>
                        <p className="text-text-secondary mt-2 text-base sm:text-lg">The product you are looking for does not exist.</p>
                    </NCard>
                </div>
            </div>
        );
    }

    const aiSimilarProducts = products.filter(p => p.category === product.category && p.id !== product.id && p.isAIRecommended).slice(0, 4);
    const patientsAlsoViewed = products.filter(p => p.id !== product.id && !aiSimilarProducts.some(sp => sp.id === p.id)).slice(5, 9);
    const vendorUrl = `/marketplace/vendor/${encodeURIComponent(vendor.name)}`;
    const highlightedVendorName = vendor.name.replace(/™ AI/g, '™ <span class="text-electric-blue">AI</span>');

    return (
        <div>
            <CategoryNavBar />
            <div className="p-6 sm:p-8 space-y-8">
                {/* Section 1: Product Hero */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                    {/* Left: Image */}
                    <div className="bg-deep-graphite rounded-xl h-96 w-full flex items-center justify-center border border-cold-steel shadow-[0_0_20px_rgba(0,0,0,0.15)]">
                         {product.image ? 
                            <img src={product.image} alt={product.name} className="w-full h-full object-cover rounded-lg" /> :
                            <span className="text-text-secondary">Product Image Placeholder</span>
                        }
                    </div>

                    {/* Right: Details */}
                    <div className="flex flex-col gap-3">
                        <p className="text-text-secondary text-base">{product.category}</p>
                        <h1 className="text-white text-3xl sm:text-4xl font-semibold">{product.name}</h1>
                        <ProductBadges product={product} />
                        <p className="text-text-secondary text-base sm:text-lg">
                            by{' '}
                            <Link to={vendorUrl} onClick={() => emitEvent("vendor_view", { vendorId: vendor.id })} className="hover:text-electric-blue transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue rounded">
                                {vendor.name}
                            </Link>
                        </p>
                        <PriceCompare price={product.price} msrp={product.msrp} />
                        <div className="flex items-center gap-4 mt-4 flex-wrap">
                            <button className="px-6 py-2.5 bg-deep-graphite border border-cold-steel rounded-lg text-white hover:bg-obsidian-smoke transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue focus-visible:ring-offset-0">
                                Contact Vendor
                            </button>
                            <button 
                                onClick={() => emitEvent("add_to_cart_click", { productId: product.id })}
                                className="px-6 py-2.5 bg-deep-graphite border border-cold-steel rounded-lg text-white hover:bg-obsidian-smoke transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue focus-visible:ring-offset-0">
                                Add to Clinic List
                            </button>
                        </div>
                    </div>
                </section>

                {/* Section 2: Product Description */}
                <section className="bg-obsidian-smoke rounded-xl border border-cold-steel p-6 shadow-[0_0_20px_rgba(0,0,0,0.15)]">
                    <h2 className="text-2xl sm:text-3xl font-ptsans text-text-white mb-4">Product <span className="text-electric-blue">Overview</span></h2>
                    <p className="text-text-secondary leading-snug text-base sm:text-lg">{product.description}</p>
                </section>

                {/* Product Intelligence Section */}
                <section>
                    <h2 className="text-2xl sm:text-3xl font-ptsans text-text-white mb-4">Product <span className="text-electric-blue">Intelligence</span></h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                        <ProductIntelCard name={product.name} />
                        <div className="space-y-4">
                            <InsightBlurb text="This product is frequently purchased by high-volume clinics, indicating strong performance and reliability." />
                            <HeatmapBar />
                            <TrendSignal trend="up" label="Increased clinic inquiries" />
                        </div>
                    </div>
                </section>

                {/* Section 3: Specifications */}
                {product.specs && Object.keys(product.specs).length > 0 && (
                    <ProductSpecsPanel product={product} />
                )}
                
                {/* Section: AI Similar Products */}
                {aiSimilarProducts.length > 0 && (
                    <section>
                        <h2 className="text-2xl sm:text-3xl font-ptsans text-text-white mb-6"><span className="text-electric-blue">AI</span> Similar Products</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                           {aiSimilarProducts.map(p => (
                               <ProductCard key={p.id} product={p} />
                           ))}
                        </div>
                    </section>
                )}

                {/* Section: Patients Also Viewed */}
                {patientsAlsoViewed.length > 0 && (
                    <section>
                        <h2 className="text-2xl sm:text-3xl font-ptsans text-text-white mb-6">Patients Also <span className="text-electric-blue">Viewed</span></h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                           {patientsAlsoViewed.map(p => (
                               <ProductCard key={p.id} product={p} />
                           ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};
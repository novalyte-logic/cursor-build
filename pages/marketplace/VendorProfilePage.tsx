import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../../data/products';
import { vendors } from '../../data/vendors';
import { ProductCard } from '../../components/ProductCard';
import { NCard } from '../../components/NCard';
import { CategoryNavBar } from '../../components/marketplace/CategoryNavBar';
import { emitEvent } from '../../lib/events';
import NVendorGridSkeleton from '../../components/skeletons/NVendorGridSkeleton';
import VendorBadges from '../../components/badges/VendorBadges';

const StarIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${className}`} viewBox="0 0 20 20" fill="currentColor">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
);

const ExternalLinkIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
);

export const VendorProfilePage: React.FC = () => {
    const [loading, setLoading] = useState(true);
    const { vendor: vendorName } = useParams<{ vendor: string }>();
    const vendor = vendors.find(v => v.name === vendorName);
    
    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 400);
        return () => clearTimeout(timer);
    }, [vendorName]);

    useEffect(() => {
        if (vendor) {
            emitEvent("vendor_view", { vendorId: vendor.id });
        }
    }, [vendor]);

    if(loading) return (
        <div>
            <CategoryNavBar />
            <NVendorGridSkeleton />
        </div>
    );

    if (!vendor) {
        return (
            <div>
                <CategoryNavBar />
                <div className="p-8">
                    <NCard className="text-center p-6">
                        <h1 className="text-2xl sm:text-3xl font-ptsans text-text-white">Vendor not <span className="text-electric-blue">found.</span></h1>
                    </NCard>
                </div>
            </div>
        );
    }
    
    const vendorProducts = products.filter(p => p.vendorId === vendor.id);
    const highlightedVendorName = vendor.name.replace(/™ AI/g, '™ <span class="text-electric-blue">AI</span>');

    return (
        <div>
            <CategoryNavBar />
            <div className="p-6 sm:p-8 space-y-8">
                {/* Section 1: Vendor Hero */}
                <header className="bg-deep-graphite rounded-xl border border-cold-steel shadow-[0_0_20px_rgba(0,0,0,0.15)] overflow-hidden">
                    <div className="h-40 bg-obsidian-smoke"></div>
                    <div className="p-6">
                        <div className="flex flex-col sm:flex-row gap-6 -mt-20">
                            <div className="w-28 h-28 rounded-xl bg-obsidian-smoke border-4 border-deep-graphite flex-shrink-0"></div>
                            <div className="flex-grow pt-16">
                                <h1 className="text-text-white text-3xl sm:text-4xl font-bold" dangerouslySetInnerHTML={{ __html: highlightedVendorName }}></h1>
                                <VendorBadges vendor={vendor} />
                                <div className="flex items-center flex-wrap gap-x-4 gap-y-2 mt-3 text-text-secondary">
                                    <div className="flex items-center gap-1.5">
                                        <StarIcon className="text-amber-400" />
                                        <span className="font-medium text-text-white">{vendor.rating.toFixed(1)}</span>
                                    </div>
                                    <div className="w-px h-4 bg-cold-steel"></div>
                                    <span>{vendor.location}</span>
                                    <div className="w-px h-4 bg-cold-steel"></div>
                                    <a href={vendor.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-electric-blue transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue rounded">
                                        <span>Website</span>
                                        <ExternalLinkIcon />
                                    </a>
                                </div>
                                <div className="mt-3 flex flex-wrap gap-2">
                                    {vendor.categories.map(cat => (
                                        <span key={cat} className="text-xs px-3 py-1 bg-obsidian-smoke border border-cold-steel rounded-full text-text-secondary">{cat}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Section 2: About Vendor */}
                <section className="bg-obsidian-smoke rounded-xl border border-cold-steel p-6 shadow-[0_0_20px_rgba(0,0,0,0.15)]">
                    <h2 className="text-2xl sm:text-3xl font-ptsans text-text-white mb-4">About <span className="text-electric-blue" dangerouslySetInnerHTML={{ __html: highlightedVendorName }}></span></h2>
                    <p className="text-text-secondary leading-snug text-base sm:text-lg">
                        {vendor.description}
                    </p>
                </section>

                {/* Section 3: Vendor Products */}
                <section>
                    <h2 className="text-2xl sm:text-3xl font-ptsans text-text-white mb-6">Products from this <span className="text-electric-blue">Vendor</span></h2>
                    {vendorProducts.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {vendorProducts.map(product => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                />
                            ))}
                        </div>
                    ) : (
                        <NCard>
                            <p className="text-center p-6 text-text-secondary">No products found for this vendor.</p>
                        </NCard>
                    )}
                </section>
            </div>
        </div>
    );
};

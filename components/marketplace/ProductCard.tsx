import React from 'react';
import { Link } from 'react-router-dom';
import { NCard } from '../NCard';
import { NButton } from '../NButton';
import type { Product } from '../../data/products';
import { vendors } from '../../data/vendors';
import { emitEvent } from '../../lib/events';
import ProductBadges from '../badges/ProductBadges';
import PriceBlock from '../pricing/PriceBlock';

const StarIcon: React.FC<{ color: string }> = ({ color }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${color}`} viewBox="0 0 20 20" fill="currentColor">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
);

const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    return (
        <div className="flex items-center gap-0.5">
            {[...Array(fullStars)].map((_, i) => <StarIcon key={`full-${i}`} color="text-amber-400" />)}
            {hasHalfStar && (
                <div className="relative">
                    <StarIcon color="text-gray-600" />
                    <div className="absolute top-0 left-0 h-full w-1/2 overflow-hidden">
                        <StarIcon color="text-amber-400" />
                    </div>
                </div>
            )}
            {[...Array(emptyStars)].map((_, i) => <StarIcon key={`empty-${i}`} color="text-gray-600" />)}
        </div>
    );
};


export const ProductCard: React.FC<{ product: Product; onCardClick?: () => void }> = ({ product, onCardClick }) => {
    const vendor = vendors.find(v => v.id === product.vendorId);
    
    const handleClick = () => {
        if (onCardClick) {
            onCardClick();
        } else {
            emitEvent("product_view", { productId: product.id });
        }
    };
    
    return (
        <Link to={`/marketplace/product/${product.id}`} onClick={handleClick} className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue rounded-xl">
            <NCard className="flex flex-col h-full transition-all duration-150 hover:bg-[#1A1A1F] cursor-pointer relative">
                {product.aiGenerated && (
                  <span className="absolute top-3 left-3 bg-electric-blue text-black text-[10px] px-2 py-1 rounded-lg font-bold z-10">
                    AI Generated
                  </span>
                )}
                <div className="bg-deep-graphite h-40 w-full rounded-lg mb-4">
                    {product.image ? 
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover rounded-lg" /> :
                        null
                    }
                </div>
                <div className="flex-grow flex flex-col">
                    <div className="flex-grow">
                        <h4 className="font-ptsans text-lg text-text-white mb-1 leading-tight">{product.name}</h4>
                        {vendor && (
                            <p className="font-ptsans text-base text-text-secondary mb-2">
                                by{' '}
                                <Link
                                    to={`/marketplace/vendor/${vendor.name}`}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        emitEvent("vendor_view", { vendorId: vendor.id });
                                    }}
                                    className="hover:text-electric-blue transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
                                >
                                    {vendor.name}
                                </Link>
                            </p>
                        )}
                        <p className="font-ptsans text-base sm:text-lg text-text-secondary mt-2 line-clamp-2 leading-snug">{product.description}</p>
                        {product.rating && (
                            <div className="flex items-center gap-2 my-4">
                                <StarRating rating={product.rating} />
                                <span className="text-xs text-text-tertiary">({product.rating.toFixed(1)})</span>
                            </div>
                        )}
                    </div>
                    <PriceBlock price={product.price} msrp={product.msrp} />
                    <div className="mt-4">
                        <ProductBadges product={product} />
                    </div>
                    <div className="mt-auto pt-4 flex items-center">
                        <NButton>View</NButton>
                    </div>
                </div>
            </NCard>
        </Link>
    );
};

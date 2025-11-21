import React from 'react';
import { useNavigate } from 'react-router-dom';
import type { Vendor } from '../../data/vendors';
import { emitEvent } from '../../lib/events';
import VendorBadges from '../badges/VendorBadges';

const StarIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
);

export const VendorMiniCard: React.FC<{ vendor: Vendor }> = ({ vendor }) => {
    const navigate = useNavigate();
    const path = `/marketplace/vendor/${encodeURIComponent(vendor.name)}`;

    const handleClick = () => {
        emitEvent("vendor_view", { vendorId: vendor.id });
        navigate(path);
    };

    return (
        <div
            role="button"
            tabIndex={0}
            aria-label={`View vendor ${vendor.name}`}
            onClick={handleClick}
            onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleClick();
                }
            }}
            className="
                bg-deep-graphite border border-cold-steel rounded-xl p-6 
                flex flex-col gap-4 h-full cursor-pointer 
                hover:bg-[#1A1A1F]
                transition-all duration-150 
                focus-visible:ring-2 focus-visible:ring-electric-blue 
                focus-visible:outline-none
                shadow-[0_0_20px_rgba(0,0,0,0.15)]
            "
        >
            <div className="flex items-center gap-4">
                {vendor.logo ? (
                    <div className="w-12 h-12 rounded-md bg-obsidian-smoke border border-cold-steel" />
                ) : (
                    <div className="w-12 h-12 rounded-md bg-obsidian-smoke" />
                )}

                <h3 className="text-lg font-bold text-text-white" dangerouslySetInnerHTML={{ __html: vendor.name.replace(/™ AI/g, '™ <span class="text-electric-blue">AI</span>') }} />
            </div>
            
            <VendorBadges vendor={vendor} />

            <p className="text-sm text-text-secondary flex-grow line-clamp-2 leading-snug mt-1">
                {vendor.description}
            </p>
            
            <p className="text-xs text-text-tertiary truncate">
                {vendor.categories.join(', ')}
            </p>

            <div className="
                flex items-center justify-between
                text-sm text-text-secondary
                border-t border-cold-steel pt-4 mt-auto
            ">
                <span>{vendor.location || "Global"}</span>

                {vendor.rating && (
                    <span className="flex items-center gap-1 text-amber-400 font-medium">
                        <StarIcon /> {vendor.rating.toFixed(1)}
                    </span>
                )}
            </div>
        </div>
    );
};

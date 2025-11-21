import React from 'react';
import { categories } from '../../data/categories';
import { vendors } from '../../data/vendors';

const FilterSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="mb-6 border-b border-cold-steel/50 pb-6 last:border-0 last:pb-0">
        <h4 className="text-sm font-semibold text-text-white mb-3">{title}</h4>
        {children}
    </div>
);

const CheckboxItem: React.FC<{ label: string }> = ({ label }) => (
    <label className="flex items-center space-x-2 cursor-pointer p-2 rounded-lg hover:bg-[#1A1A1F] transition-colors group">
        <div className="relative flex items-center">
            <input type="checkbox" className="peer appearance-none w-4 h-4 rounded bg-obsidian-smoke border border-cold-steel checked:bg-electric-blue checked:border-electric-blue focus:ring-0 focus:outline-none transition-all" />
            <svg className="absolute w-3 h-3 text-black hidden peer-checked:block pointer-events-none left-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
        </div>
        <span className="text-sm text-text-secondary group-hover:text-text-white transition-colors">{label}</span>
    </label>
);

const RadioItem: React.FC<{ label: string; name: string }> = ({ label, name }) => (
    <label className="flex items-center space-x-2 cursor-pointer p-2 rounded-lg hover:bg-[#1A1A1F] transition-colors group">
        <div className="relative flex items-center">
            <input type="radio" name={name} className="peer appearance-none w-4 h-4 rounded-full bg-obsidian-smoke border border-cold-steel checked:border-electric-blue focus:ring-0 focus:outline-none transition-all" />
            <div className="absolute w-2 h-2 bg-electric-blue rounded-full hidden peer-checked:block pointer-events-none left-1"></div>
        </div>
        <span className="text-sm text-text-secondary group-hover:text-text-white transition-colors">{label}</span>
    </label>
);

export const MarketplaceFilters: React.FC = () => {
    return (
        <div className="bg-deep-graphite rounded-xl border border-cold-steel p-6 shadow-[0_0_20px_rgba(0,0,0,0.15)] sticky top-24">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-cold-steel">
                <h3 className="text-lg font-ptsans text-text-white font-semibold">Filters</h3>
                <button className="text-xs text-electric-blue hover:text-white transition-colors font-medium">Reset All</button>
            </div>

            {/* Categories Section (Multi-select) */}
            <FilterSection title="Categories">
                <div className="space-y-0.5 max-h-48 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-cold-steel scrollbar-track-transparent">
                    {categories.map(cat => (
                        <CheckboxItem key={cat.id} label={cat.name} />
                    ))}
                </div>
            </FilterSection>

            {/* Price Range Section */}
            <FilterSection title="Price Range">
                <div className="flex items-center gap-2">
                    <div className="relative flex-1">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary text-xs">$</span>
                        <input type="number" placeholder="Min" className="w-full bg-[#1A1B20] rounded-lg border border-cold-steel pl-6 pr-2 py-2 text-sm text-text-white placeholder:text-text-tertiary focus:border-electric-blue focus:outline-none transition-colors" />
                    </div>
                    <span className="text-text-tertiary">-</span>
                    <div className="relative flex-1">
                         <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary text-xs">$</span>
                        <input type="number" placeholder="Max" className="w-full bg-[#1A1B20] rounded-lg border border-cold-steel pl-6 pr-2 py-2 text-sm text-text-white placeholder:text-text-tertiary focus:border-electric-blue focus:outline-none transition-colors" />
                    </div>
                </div>
            </FilterSection>

            {/* Vendors Section */}
            <FilterSection title="Vendors">
                <div className="relative mb-2">
                    <input type="text" placeholder="Find vendor..." className="w-full bg-[#1A1B20] rounded-md border border-cold-steel px-3 py-1.5 text-xs text-text-white placeholder:text-text-tertiary focus:border-electric-blue focus:outline-none mb-2" />
                </div>
                <div className="space-y-0.5 max-h-48 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-cold-steel scrollbar-track-transparent">
                    {vendors.map(v => (
                         <CheckboxItem key={v.id} label={v.name} />
                    ))}
                </div>
            </FilterSection>

            {/* Certifications Section */}
            <FilterSection title="Certifications">
                 <div className="space-y-0.5">
                    <CheckboxItem label="FDA Approved" />
                    <CheckboxItem label="CE Marked" />
                    <CheckboxItem label="ISO 13485" />
                    <CheckboxItem label="GMP Certified" />
                    <CheckboxItem label="HIPAA Compliant" />
                </div>
            </FilterSection>

            {/* Rating Section */}
            <FilterSection title="Rating">
                 <div className="space-y-0.5">
                    <RadioItem label="4★ & Up" name="rating" />
                    <RadioItem label="3★ & Up" name="rating" />
                    <RadioItem label="Any Rating" name="rating" />
                </div>
            </FilterSection>
            
            <button className="w-full bg-electric-blue text-text-white font-medium py-2 rounded-lg mt-2 hover:bg-hover-blue transition-colors shadow-lg shadow-electric-blue/20">
                Apply Filters
            </button>
        </div>
    );
};

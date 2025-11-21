import React from 'react';

export interface MetricCardProps {
  title: React.ReactNode;
  value: string | number;
  subtitle?: string;
  footer?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({ title, value, subtitle, footer }) => {
  return (
    <div className="bg-obsidian-smoke rounded-xl shadow-[0_0_20px_rgba(0,0,0,0.15)] border border-cold-steel flex flex-col min-h-[140px]">
      <div className="p-6 flex-grow">
        <h3 className="text-lg font-medium text-text-secondary">{title}</h3>
        <p className="text-3xl font-semibold text-text-white mt-2 leading-tight">{value}</p>
        {subtitle && (
          <p className="text-base text-text-secondary mt-1">{subtitle}</p>
        )}
      </div>
      {footer && (
        <div className="border-t border-cold-steel px-6 py-3 text-sm text-text-tertiary">
          {footer}
        </div>
      )}
    </div>
  );
};
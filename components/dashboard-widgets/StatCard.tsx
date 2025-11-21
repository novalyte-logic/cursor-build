import React from 'react';

export interface StatCardProps {
  title: React.ReactNode;
  value: string | number;
  icon?: React.ReactNode;
  change?: string;
  changeColor?: 'positive' | 'negative' | 'neutral';
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, icon, change, changeColor = 'neutral' }) => {
  const colorClasses = {
    positive: 'text-green-400',
    negative: 'text-red-400',
    neutral: 'text-text-secondary',
  };

  return (
    <div className="bg-obsidian-smoke rounded-xl shadow-[0_0_20px_rgba(0,0,0,0.15)] border border-cold-steel p-6 relative flex flex-col">
      {icon && (
        <div className="absolute top-4 right-4 text-text-secondary">
          {icon}
        </div>
      )}
      <div className="mb-2">
        <h4 className="text-base font-medium text-text-secondary">{title}</h4>
      </div>
      <div className="flex-grow flex items-end">
        <p className="text-2xl font-semibold text-text-white mr-2 leading-tight">{value}</p>
        {change && (
          <span className={`text-base font-medium ${colorClasses[changeColor]}`}>
            {change}
          </span>
        )}
      </div>
    </div>
  );
};
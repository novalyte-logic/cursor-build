import React from 'react';
import { NavLink } from 'react-router-dom';
import { categories } from '../../data/categories';

export const CategoryNavBar: React.FC = () => {
  return (
    <nav className="bg-deep-graphite border-b border-cold-steel px-6 py-4">
      <div className="flex gap-2 overflow-x-auto">
        {categories.map(category => (
          <NavLink
            key={category.id}
            to={`/marketplace/category/${encodeURIComponent(category.name)}`}
            className={({ isActive }) =>
              `whitespace-nowrap flex-shrink-0 text-sm font-medium px-4 py-2 rounded-xl transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue ${
                isActive
                  ? 'text-electric-blue bg-[#1A1A1F] border-b-2 border-electric-blue'
                  : 'text-text-secondary hover:bg-[#1A1A1F] hover:text-electric-blue'
              }`
            }
          >
            {category.name}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};
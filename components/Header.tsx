import React from "react";
import { NavLink, Link } from "react-router-dom";
import { Logo } from "./Logo";

export const Header: React.FC = () => {
  const navItems = [
    { to: "/", label: "Home" },
    { to: "/platform", label: "Platform" },
    { to: "/marketplace", label: "Marketplace" },
    { to: "/marketplace/vendors", label: "Vendors" },
    { to: "/vendors/onboarding", label: "Become a Vendor" },
    { to: "/patient", label: "Patient App" },
  ];

  return (
    <header className="w-full bg-novalyte-black border-b border-cold-steel h-16 sm:h-20 px-4 sm:px-6 lg:px-8 flex items-center justify-between select-none">
      {/* LEFT — BRAND */}
      <div className="flex items-center">
        <Link to="/" className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue rounded-lg">
          <Logo className="h-8 w-8 sm:h-10 sm:w-10" />
          <div className="flex items-end gap-1">
            <span className="text-text-white text-xl sm:text-2xl font-bold tracking-tight">
              Novalyte™
            </span>
            <span className="text-electric-blue text-xl sm:text-2xl font-bold">
              AI
            </span>
          </div>
        </Link>
      </div>

      {/* CENTER — NAVIGATION */}
      <div className="flex-1 min-w-0 px-4">
        <nav className="flex items-center gap-2 text-sm font-medium overflow-x-auto whitespace-nowrap justify-center md:justify-start">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `transition-colors duration-150 px-3 py-2 sm:px-4 sm:py-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue ${
                  isActive
                    ? "text-electric-blue bg-[#1A1F1F]"
                    : "text-text-secondary hover:bg-[#1A1F1F] hover:text-electric-blue"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* RIGHT — USER SLOT */}
      <div className="flex items-center gap-4">
        <div className="w-8 h-8 rounded-lg bg-deep-graphite border border-cold-steel"></div>
      </div>
    </header>
  );
};
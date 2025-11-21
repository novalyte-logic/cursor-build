import React from 'react';
import { NavLink } from 'react-router-dom';

const realms = [
  { label: "Origin", to: "/admin/realms/origin" },
  { label: "Quantum", to: "/admin/realms/quantum" },
  { label: "Signal", to: "/admin/realms/signal" },
  { label: "Shadow", to: "/admin/realms/shadow" },
  { label: "Ascension", to: "/admin/realms/ascension" },
  { label: "Thought", to: "/admin/realms/thought" },
  { label: "Echo", to: "/admin/realms/echo" },
  { label: "Infinity", to: "/admin/realms/infinity" },
  { label: "Ascension Grid", to: "/admin/realms/ascension-grid" },
  { label: "Aurora Field", to: "/admin/realms/aurora-field" },
  { label: "Astral Matrix", to: "/admin/realms/astral-matrix" },
  { label: "Primal Engine", to: "/admin/realms/primal-engine" },
  { label: "Luminos Grid", to: "/admin/realms/luminos-grid" },
  { label: "Neural Conduit", to: "/admin/realms/neural-conduit" },
  { label: "Superconscious", to: "/admin/realms/superconscious" },
  { label: "Cerebral Vortex", to: "/admin/realms/cerebral-vortex" },
  { label: "Divine Chamber", to: "/admin/realms/divine-chamber" },
];

export default function RealmSwitcher() {
  const baseClasses = "px-3 py-1 rounded-lg text-xs font-bold transition-colors";
  const inactiveClasses = "bg-electric-blue text-black hover:bg-hover-blue";
  const activeClasses = "bg-white text-black ring-2 ring-electric-blue";

  return (
    <div className="flex flex-wrap gap-3 mb-8">
      {realms.map((r, i) => (
        <NavLink
          key={i}
          to={r.to}
          className={({ isActive }) => `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}
        >
          {r.label}
        </NavLink>
      ))}
    </div>
  );
}
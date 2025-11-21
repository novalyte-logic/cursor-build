import React from 'react';

export default function NBadge({ label, type = "default" }: { label: string, type?: "default" | "verified" | "ai" | "trending" | "new" | "premium" }) {
  const styles = {
    default: "text-electric-blue border-electric-blue",
    verified: "text-green-400 border-green-400",
    ai: "text-electric-blue border-electric-blue",
    trending: "text-yellow-400 border-yellow-400",
    new: "text-purple-400 border-purple-400",
    premium: "text-text-white border-electric-blue",
  };

  return (
    <span
      className={
        "px-2.5 py-1 text-xs font-medium border rounded-lg bg-[#1A1B20] " +
        styles[type]
      }
    >
      {label}
    </span>
  );
}

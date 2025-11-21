import React from 'react';

// FIX: Extracted inline props to a dedicated interface to provide better type context for React, resolving errors with the 'key' prop in lists.
interface AiAuditCardProps {
  audit: { title: string; status: 'pass' | 'warn' | 'fail'; timestamp: string; description: string; };
}

const AiAuditCard: React.FC<AiAuditCardProps> = ({ audit }) => {
  const colors = {
    pass: "text-green-400",
    warn: "text-yellow-400",
    fail: "text-red-400",
  };

  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-6">
      <div className="flex justify-between items-center">
        <p className="text-white font-semibold text-lg">{audit.title}</p>
        <span className={`${colors[audit.status]} text-sm font-semibold`}>
          {audit.status.toUpperCase()}
        </span>
      </div>
      <p className="text-text-secondary text-xs mt-2">{audit.timestamp}</p>
      <p className="text-white text-sm mt-4">{audit.description}</p>
    </div>
  );
}

export default AiAuditCard;

import React from 'react';

export default function AiSimilarityCluster({ cluster }: { cluster: string[] }) {
  return (
    <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-6">
      <p className="text-white font-medium mb-3">
        Similar Symptom Cluster
      </p>

      <div className="space-y-1 text-xs">
        {cluster.map((c, i) => (
          <p key={i} className="text-electric-blue">• {c}</p>
        ))}
      </div>
    </div>
  );
}
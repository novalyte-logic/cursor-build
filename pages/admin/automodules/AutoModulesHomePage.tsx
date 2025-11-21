import React from 'react';
import AiMicroCluster from "../../../components/admin/automodules/AiMicroCluster";
import AiAutoInsightCard from "../../../components/admin/automodules/AiAutoInsightCard";
import AiVectorChip from "../../../components/admin/automodules/AiVectorChip";
import AiPredictiveSeed from "../../../components/admin/automodules/AiPredictiveSeed";

export default function AutoModulesHomePage() {

  const insights = [
    "New behavioral drift detected in vendor marketplace.",
    "AI predicts 34% surge in men's recovery equipment.",
    "Micro-cluster evolution detected in recommendation engine."
  ];

  return (
    <div className='p-8'>
      <h1 className="text-white text-2xl font-semibold mb-6">AI Auto-Modules Engine</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <AiMicroCluster label="Cluster A1" />
        <AiMicroCluster label="Cluster B7" />
        <AiMicroCluster label="Cluster C3" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {insights.map((i, idx) => (
          <AiAutoInsightCard key={idx} insight={i} />
        ))}
      </div>

      <div className="flex gap-3 mb-8">
        <AiVectorChip value="12.4" />
        <AiVectorChip value="8.9" />
        <AiVectorChip value="15.2" />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <AiPredictiveSeed id={101} />
        <AiPredictiveSeed id={102} />
        <AiPredictiveSeed id={103} />
        <AiPredictiveSeed id={104} />
      </div>
    </div>
  );
}

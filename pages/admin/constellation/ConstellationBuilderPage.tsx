import React from 'react';
import AiConstellationLine from "../../../components/admin/constellation/AiConstellationLine";
import AiStar from "../../../components/admin/constellation/AiStar";
import AiConstellationInsightCard from "../../../components/admin/constellation/AiConstellationInsightCard";

export default function ConstellationBuilderPage() {
  return (
    <div className="p-8">
      <h1 className="text-white text-2xl font-semibold mb-6">Constellation Builder</h1>

      <div className="bg-[#0F1014] border border-cold-steel rounded-xl p-8">
        <div className="flex items-center gap-6">
          <AiStar size={20} color="#4FC3F7" label="Signal" />
          <AiConstellationLine />
          <AiStar size={24} color="#FF6F61" label="Anomaly" />
          <AiConstellationLine />
          <AiStar size={16} color="#BA68C8" label="Pattern" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <AiConstellationInsightCard
            title="Cluster Meaning"
            insight="This constellation suggests a rising anomaly-driven trend within men’s recovery equipment."
          />
          <AiConstellationInsightCard
            title="Behavioral Interpretation"
            insight="AI predicts cross-category signal reinforcement over the next cycles."
          />
          <AiConstellationInsightCard
            title="Predictive Outcome"
            insight="Likely increase in demand signals for performance optimization devices."
          />
        </div>
      </div>
    </div>
  );
}
import React from "react";
import AiThoughtNode from "../../../components/admin/ai/AiThoughtNode";
import AiThoughtPath from "../../../components/admin/ai/AiThoughtPath";
import AiHypothesisCard from "../../../components/admin/ai/AiHypothesisCard";
import AiReasonBranch from "../../../components/admin/ai/AiReasonBranch";
import AiThoughtScore from "../../../components/admin/ai/AiThoughtScore";
import AiUncertaintyMeter from "../../../components/admin/ai/AiUncertaintyMeter";

export default function AiMetaReasoningPage() {
  const nodes = [
    { label: "Gather Signals", detail: "Collecting contextual cues." },
    { label: "Interpret Inputs", detail: "Parsing multi-layered meaning." },
    { label: "Hypothesis Formation", detail: "Drafting internal theories." },
    { label: "Branch Evaluation", detail: "Testing possible outcomes." },
    { label: "Final Selection", detail: "Choosing most coherent path." },
  ];

  const hypotheses = [
    { title: "User intent prioritization", detail: "Predicting user desire pathways.", confidence: 82 },
    { title: "Product personalization", detail: "Mapping individual preference trends.", confidence: 76 },
    { title: "Operational inference", detail: "Identifying optimization routes.", confidence: 88 },
  ];

  const branches = [
    { label: "Branch A", analysis: "Most efficient pathway based on behavioral patterns." },
    { label: "Branch B", analysis: "Higher uncertainty but potentially higher value." },
    { label: "Branch C", analysis: "Low yield; deprioritized." },
  ];

  return (
    <div>
      <h1 className="text-2xl sm:text-3xl font-semibold text-white mb-8">
        AI Meta-Reasoning Engine
      </h1>

      {/* Thought Flow */}
      <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-8 mb-12">
        <p className="text-white text-lg font-semibold mb-6">Thought Flow Pathway</p>
        {nodes.map((n, i) => (
          <div key={i}>
            <AiThoughtNode node={n} />
            {i < nodes.length - 1 && <AiThoughtPath />}
          </div>
        ))}
      </div>

      {/* Hypotheses */}
      <h2 className="text-xl font-semibold text-white mb-4">Generated Hypotheses</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {hypotheses.map((h, i) => (
          <AiHypothesisCard key={i} hypothesis={h} />
        ))}
      </div>

      {/* Reason Branches */}
      <h2 className="text-xl font-semibold text-white mb-4">Reasoning Branches</h2>
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {branches.map((b, i) => (
          <AiReasonBranch key={i} branch={b} />
        ))}
      </div>
      
      {/* Scores & Meters */}
      <h2 className="text-xl font-semibold text-white mb-4">Final Assessment</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <AiThoughtScore score={85} />
        <AiUncertaintyMeter level={15} />
      </div>
    </div>
  );
}

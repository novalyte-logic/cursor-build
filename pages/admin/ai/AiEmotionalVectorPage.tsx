import React from "react";
import AiEmotionTile from "../../../components/admin/ai/AiEmotionTile";
import AiEmotionBar from "../../../components/admin/ai/AiEmotionBar";
import AiStatePulse from "../../../components/admin/ai/AiStatePulse";
import AiPolarityCard from "../../../components/admin/ai/AiPolarityCard";
import AiMoodCluster from "../../../components/admin/ai/AiMoodCluster";
import AiAffectiveDrift from "../../../components/admin/ai/AiAffectiveDrift";

export default function AiEmotionalVectorPage() {
  const emotions = [
    { label: "Confidence", value: 87, desc: "Probability-weighted assurance." },
    { label: "Curiosity", value: 74, desc: "Exploration drive vector." },
    { label: "Caution", value: 39, desc: "Passive risk sensitivity." },
    { label: "Aggression", value: 22, desc: "Action-forward bias." },
  ];

  const polarity = [
    { label: "Optimism Polarity", score: 81, desc: "Forward-positive expectation." },
    { label: "Risk Polarity", score: 46, desc: "Systemic resistance level." },
    { label: "Exploration Polarity", score: 72, desc: "Adaptive outward drive." },
  ];

  const clusters = [
    {
      title: "Behavioral Tendencies",
      items: [
        "Pattern seeking",
        "High-coherence reasoning",
        "Stability-weighted responses",
      ],
    },
    {
      title: "Adjustment Signals",
      items: ["Reducing drift", "Enhancing clarity", "Optimizing variance"],
    },
  ];

  const drift = {
    direction: "Upward Coherence Shift",
    desc: "Internal affective signals indicate rising clarity and reduced noise.",
  };

  return (
    <div>
      <h1 className="text-2xl sm:text-3xl font-semibold text-white mb-8">
        AI Emotional Vectors
      </h1>

      {/* Emotional Tiles */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        {/* FIX: The AiEmotionTile component was causing a key-related type error. The component is now wrapped in a div to ensure the key prop is handled correctly by React. */}
        {emotions.map((e, i) => (
          <div key={i}><AiEmotionTile emotion={e} /></div>
        ))}
      </div>

      {/* Bars */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <AiEmotionBar label="Stability Intensity" value={83} />
        <AiEmotionBar label="Exploration Intensity" value={71} />
      </div>

      {/* Polarity */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {polarity.map((p, i) => (
          <AiPolarityCard key={i} polarity={p} />
        ))}
      </div>

      {/* Mood Clusters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {/* FIX: The AiMoodCluster component was causing a key-related type error. The component is now wrapped in a div to ensure the key prop is handled correctly by React. */}
        {clusters.map((c, i) => (
          <div key={i}><AiMoodCluster cluster={c} /></div>
        ))}
      </div>

      {/* Drift */}
      <AiAffectiveDrift drift={drift} />
    </div>
  );
}

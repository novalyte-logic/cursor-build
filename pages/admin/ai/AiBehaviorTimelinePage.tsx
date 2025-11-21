import React from "react";
import AiTimelineCluster from "../../../components/admin/ai/AiTimelineCluster";
import AiEventMeta from "../../../components/admin/ai/AiEventMeta";
import AiSignalTag from "../../../components/admin/ai/AiSignalTag";

export default function AiBehaviorTimelinePage() {

  const clusters = [
    {
      events: [
        {
          title: "Signal Detected: Engagement Spike",
          description: "User performed rapid navigation across product pages.",
          tags: ["engagement", "pattern", "spike"],
          timestamp: "09:21:34 AM"
        },
        {
          title: "Signal Normalized",
          description: "Mapped raw activity into structured behavioral vectors.",
          tags: ["normalization", "vector"],
          timestamp: "09:21:37 AM"
        }
      ]
    },
    {
      events: [
        {
          title: "Priority Assessment",
          description: "AI evaluated urgency → medium-high.",
          tags: ["priority", "analysis"],
          timestamp: "09:21:45 AM"
        },
        {
          title: "Decision Engine Triggered",
          description: "Activated category recommendation pathways.",
          tags: ["decision", "routing"],
          timestamp: "09:21:48 AM"
        }
      ]
    }
  ];

  const signalTags = [
    "engagement",
    "stall-risk",
    "comparison-mode",
    "return-visit",
    "intent-surge"
  ];

  return (
    <div>
      <h1 className="text-3xl sm:text-4xl font-semibold text-white mb-6">
        AI Behavior Timeline
      </h1>

      <div className="flex gap-3 flex-wrap mb-8">
        {signalTags.map((s, i) => (
          <AiSignalTag key={i} label={s} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        <AiEventMeta score="0.73" impact="Medium" />
        <AiEventMeta score="0.51" impact="Low" />
        <AiEventMeta score="0.88" impact="High" />
      </div>

      <div className="space-y-12">
        {clusters.map((c, i) => (
          <AiTimelineCluster key={i} cluster={c} />
        ))}
      </div>
    </div>
  );
}

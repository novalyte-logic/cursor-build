import React, { useState } from "react";
import AiEventCard from "../../../components/admin/ai/AiEventCard";
import AiReflexPath from "../../../components/admin/ai/AiReflexPath";
import AiEventLog from "../../../components/admin/ai/AiEventLog";
// FIX: Imported AiReflexNode to render the reflex pathway.
import AiReflexNode from "../../../components/admin/ai/AiReflexNode";

export default function AiEventReactorPage() {
  const events = [
    { title: "User Viewed Red Light Therapy", timestamp: "2:41 PM" },
    { title: "Vendor Updated Pricing", timestamp: "1:09 PM" },
    { title: "Trend Spike: Testosterone Demand", timestamp: "12:22 PM" },
    { title: "New Clinic Registered Device", timestamp: "10:15 AM" },
  ];

  const reflexPath = [
    { label: "Event Received", type: "input", description: "Event received" },
    { label: "Signal Weighting", type: "process", description: "Signal weighting" },
    { label: "Relevance Scoring", type: "process", description: "Relevance scoring" },
    { label: "AI Action Triggered", type: "output", description: "AI action triggered" },
  ];

  const logs = [
    "Event normalized successfully.",
    "Behavioral index updated.",
    "Affinity scores recalculated.",
    "Prediction model alerted.",
  ];

  const [selected, setSelected] = useState(events[0]);

  return (
    <div>
      <h1 className="text-2xl font-semibold text-white mb-6">
        AI Event Reactor
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-10">
        <div className="lg:col-span-1 space-y-4">
          <h2 className="text-lg font-semibold text-text-secondary px-2">Live Events</h2>
          {events.map((e, i) => (
            <AiEventCard key={i} event={e} onSelect={setSelected} />
          ))}
        </div>

        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* FIX: Replaced AiReflexPath component with a proper mapping to render the reflex path nodes. The `path` prop is not valid for AiReflexPath. */}
          <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-6">
            <p className="text-white font-medium mb-4">Reflex Path for: {selected.title}</p>
            {reflexPath.map((item, idx) => (
              <div key={idx}>
                <AiReflexNode node={{ label: item.label, description: item.type }} />
                {idx < reflexPath.length - 1 && <AiReflexPath />}
              </div>
            ))}
          </div>
          <AiEventLog logs={logs} />
        </div>
      </div>
    </div>
  );
}
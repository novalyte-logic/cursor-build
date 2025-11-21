import React from 'react';
import AiBehaviorTimelineV2 from '../../../components/admin/behavior/AiBehaviorTimelineV2';
import { NSectionTitle } from '../../../components/NSectionTitle';

const AiBehaviorTimelineV2Page: React.FC = () => {
  const behaviorEvents = [
    {
      title: "Signal Ingested: User Engagement Spike",
      description: "AI detected a 3x increase in user activity within the 'Regenerative Devices' category.",
      timestamp: "14:31:02.541",
      tags: ["SIGNAL", "INGEST", "BEHAVIOR"],
    },
    {
      title: "Pattern Recognition Cycle",
      description: "Correlated engagement spike with recent searches for 'recovery' and 'performance'.",
      timestamp: "14:31:04.112",
      tags: ["COGNITION", "PATTERN-MATCH"],
    },
    {
      title: "Hypothesis Formed: High Purchase Intent",
      description: "AI hypothesized a >75% probability of user converting within the next session.",
      timestamp: "14:31:05.899",
      tags: ["REASONING", "HYPOTHESIS"],
    },
    {
      title: "Action Triggered: Personalized Recommendation",
      description: "Dispatched a high-priority recommendation for 'Acoustic Wave Therapy Device' to user's feed.",
      timestamp: "14:31:06.450",
      tags: ["ACTION", "OUTPUT", "RECOMMENDATION"],
    },
    {
        title: "Feedback Loop: Positive Signal",
        description: "User clicked on the recommended product, reinforcing the AI's decision pathway.",
        timestamp: "14:32:15.201",
        tags: ["FEEDBACK", "VALIDATION"],
      },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <NSectionTitle>
        AI Behavior Timeline <span className="text-electric-blue">V2</span>
      </NSectionTitle>
      <p className="text-text-secondary text-sm -mt-6 mb-8 max-w-2xl">
        A cinematic visualization of the AI's internal decision-making process over time, from signal ingestion to action. This module is a UI-only simulation.
      </p>
      <AiBehaviorTimelineV2 events={behaviorEvents} />
    </div>
  );
};

export default AiBehaviorTimelineV2Page;
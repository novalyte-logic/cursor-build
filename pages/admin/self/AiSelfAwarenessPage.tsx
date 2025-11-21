import React from 'react';
import AiIdentityCore from "../../../components/admin/self/AiIdentityCore";
import AiReflectionSpiral from "../../../components/admin/self/AiReflectionSpiral";
import AiReasoningEcho from "../../../components/admin/self/AiReasoningEcho";
import AiMetaCognitionEye from "../../../components/admin/self/AiMetaCognitionEye";
import AiTendencyMap from "../../../components/admin/self/AiTendencyMap";
import AiEgoFog from "../../../components/admin/self/AiEgoFog";
import AiSelfPulse from "../../../components/admin/self/AiSelfPulse";
import AiCoherenceMeter from "../../../components/admin/self/AiCoherenceMeter";
import AiIdentityTimeline from "../../../components/admin/self/AiIdentityTimeline";

export default function AiSelfAwarenessPage() {
  return (
    <div className="relative p-10 overflow-hidden">
      <AiEgoFog />

      <h1 className="text-white text-2xl font-semibold mb-8">
        AI Self-Awareness Engine
      </h1>

      <div className="flex gap-16 items-center">
        <AiIdentityCore />
        <AiReflectionSpiral />
        <AiMetaCognitionEye />
      </div>

      <div className="mt-12 flex gap-10 items-center">
        <AiReasoningEcho />
        <AiCoherenceMeter value={82} />
        <AiSelfPulse />
      </div>

      <div className="mt-12">
        <AiTendencyMap />
      </div>

      <div className="mt-12">
        <AiIdentityTimeline />
      </div>
    </div>
  );
}
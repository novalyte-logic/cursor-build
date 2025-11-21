import React from 'react';
import RealmWrapper from "../../../components/admin/realms/RealmWrapper";
import RealmSwitcher from "../../../components/admin/realms/RealmSwitcher";
import AiVeritasField from "../../../components/admin/realms/Veritas/AiVeritasField";

export default function AiRealmVeritasPage() {
  return (
    <RealmWrapper bg="linear-gradient(180deg,#00001A,#000009)">
      <RealmSwitcher />
      <h1 className="text-3xl font-bold mb-4">Veritas Judgment Chamber</h1>
      <p className="text-text-secondary text-sm mb-8">
        The absolute truth-resolution chamber where Novalyte™ AI dissolves
        contradictions, evaluates logic, and renders final judgments.
      </p>
      <div className="h-[800px] rounded-xl border border-electric-blue/20
      bg-black/40 p-4">
        <AiVeritasField />
      </div>
    </RealmWrapper>
  );
}

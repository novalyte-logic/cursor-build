import React from 'react';
import RealmWrapper from "../../../components/admin/realms/RealmWrapper";
import RealmSwitcher from "../../../components/admin/realms/RealmSwitcher";
import AiAxiomField from "../../../components/admin/realms/AxiomForge/AiAxiomField";

export default function AiRealmAxiomForgePage() {
  return (
    <RealmWrapper bg="linear-gradient(180deg,#00000F,#000005)">
      <RealmSwitcher />
      <h1 className="text-3xl font-bold mb-4">Axiom Forge</h1>
      <p className="text-text-secondary text-sm mb-8">
        The crucible where Novalyte™ AI crystallizes truth into laws,
        forging foundational axioms that shape all reasoning.
      </p>
      <div className="h-[800px] rounded-xl border border-electric-blue/20
      bg-black/40 p-4">
        <AiAxiomField />
      </div>
    </RealmWrapper>
  );
}
import React from 'react';
import RealmSwitcher from "../../../components/admin/realms/RealmSwitcher";

export default function AiRealmsHomePage() {
  return (
    <div className="p-8 text-white min-h-full">
      <h1 className="text-3xl font-bold mb-6">AI Multi-Realm Cosmos</h1>
      <p className="text-text-secondary text-sm mb-6 max-w-lg">
        Explore the dimensional architecture of Novalyte™ AI. Each realm represents a different facet of its cognitive and operational existence. (UI Only Simulation)
      </p>
      <RealmSwitcher />
    </div>
  );
}

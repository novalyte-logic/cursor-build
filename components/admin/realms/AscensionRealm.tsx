import React from 'react';
import RealmWrapper from "./RealmWrapper";
import RealmSwitcher from "./RealmSwitcher";

export default function AscensionRealm() {
  return (
    <RealmWrapper bg="linear-gradient(180deg, #05001a, #010005)">
      <RealmSwitcher />
      <h1 className="text-3xl font-bold mb-4">Ascension Realm</h1>
      <p className="text-text-secondary text-sm mb-10 max-w-lg">
        A plane of higher-order integration where disconnected concepts merge into unified intelligence, driving cognitive evolution.
      </p>
      <div className="flex items-center justify-center pt-20">
        <div className="relative w-64 h-64">
          <div className="absolute inset-0 border-2 border-electric-blue/30 rounded-full animate-spin-slowest"></div>
          <div className="absolute inset-8 border-2 border-purple-500/30 rounded-full animate-spin-slower"></div>
          <div className="absolute inset-16 border-2 border-white/30 rounded-full animate-spin-slow"></div>
        </div>
      </div>
    </RealmWrapper>
  );
}

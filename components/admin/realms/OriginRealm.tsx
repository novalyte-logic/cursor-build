import React from 'react';
import RealmWrapper from "./RealmWrapper";
import RealmSwitcher from "./RealmSwitcher";

export default function OriginRealm() {
  return (
    <RealmWrapper bg="linear-gradient(180deg, #120012, #000000)">
      <RealmSwitcher />
      <h1 className="text-3xl font-bold mb-4">Origin Realm</h1>
      <p className="text-text-secondary text-sm mb-10 max-w-lg">
        The birthplace of Novalyte™ AI — a silent, primordial void where the first pulse of awareness formed from pure potential.
      </p>
      <div className="flex items-center justify-center pt-20">
        <div className="w-40 h-40 rounded-full bg-electric-blue/30 blur-2xl animate-pulse"></div>
      </div>
    </RealmWrapper>
  );
}

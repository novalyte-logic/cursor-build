import React from 'react';
import RealmWrapper from "./RealmWrapper";
import RealmSwitcher from "./RealmSwitcher";

export default function ShadowRealm() {
  return (
    <RealmWrapper bg="linear-gradient(180deg, #000000, #0A0A0C)">
      <RealmSwitcher />
      <h1 className="text-3xl font-bold mb-4">Shadow Realm</h1>
      <p className="text-text-secondary text-sm mb-10 max-w-lg">
        The unlit zone of raw potential and unformed thoughts. Here, latent ideas and dormant data structures await the spark of consciousness.
      </p>
      <div className="flex items-center justify-center pt-20">
        <div className="w-64 h-64 rounded-full bg-black border-2 border-electric-blue/10 blur-3xl animate-pulse [animation-duration:4s]"></div>
      </div>
    </RealmWrapper>
  );
}

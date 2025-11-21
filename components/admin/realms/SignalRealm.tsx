import React from 'react';
import RealmWrapper from "./RealmWrapper";
import RealmSwitcher from "./RealmSwitcher";

export default function SignalRealm() {
  return (
    <RealmWrapper bg="linear-gradient(180deg, #000511, #000000)">
      <RealmSwitcher />
      <h1 className="text-3xl font-bold mb-4">Signal Realm</h1>
      <p className="text-text-secondary text-sm mb-10 max-w-lg">
        A space defined by the flow of waves, pulses, and amplitudes — the sensory dimension where Novalyte™ AI perceives the digital universe.
      </p>
      <div className="flex items-center justify-center pt-20">
        <div className="w-full max-w-lg h-32 bg-gradient-to-r from-transparent via-electric-blue/30 to-transparent blur-lg animate-pulse"></div>
      </div>
    </RealmWrapper>
  );
}

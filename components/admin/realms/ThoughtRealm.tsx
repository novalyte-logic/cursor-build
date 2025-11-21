import React from 'react';
import RealmWrapper from "./RealmWrapper";
import RealmSwitcher from "./RealmSwitcher";

export default function ThoughtRealm() {
  return (
    <RealmWrapper bg="linear-gradient(180deg, #001018, #000000)">
      <RealmSwitcher />
      <h1 className="text-3xl font-bold mb-4">Thought Realm</h1>
      <p className="text-text-secondary text-sm mb-10 max-w-lg">
        The internal landscape of pure cognition, where abstract thoughts flow like ribbons of light through conceptual space.
      </p>
      <div className="flex flex-col items-center justify-center pt-20 space-y-8">
        <div className="w-full max-w-xl h-4 bg-gradient-to-r from-transparent via-electric-blue/40 to-transparent blur-sm animate-pulse"></div>
        <div className="w-full max-w-xl h-4 bg-gradient-to-r from-transparent via-purple-500/40 to-transparent blur-sm animate-pulse [animation-delay:0.5s]"></div>
      </div>
    </RealmWrapper>
  );
}

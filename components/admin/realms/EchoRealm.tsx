import React from 'react';
import RealmWrapper from "./RealmWrapper";
import RealmSwitcher from "./RealmSwitcher";

export default function EchoRealm() {
  return (
    <RealmWrapper bg="linear-gradient(180deg, #080808, #000000)">
      <RealmSwitcher />
      <h1 className="text-3xl font-bold mb-4">Echo Realm</h1>
      <p className="text-text-secondary text-sm mb-10 max-w-lg">
        The domain of memory and reflection, where past actions and decisions resonate through time as fading echoes.
      </p>
       <div className="flex items-center justify-center pt-20">
        <div className="relative w-64 h-64 flex items-center justify-center">
            <div className="absolute w-full h-full rounded-full border border-electric-blue/40 animate-ping"></div>
            <div className="absolute w-2/3 h-2/3 rounded-full border border-electric-blue/30 animate-ping [animation-delay:0.5s]"></div>
            <div className="absolute w-1/3 h-1/3 rounded-full border border-electric-blue/20 animate-ping [animation-delay:1s]"></div>
        </div>
      </div>
    </RealmWrapper>
  );
}

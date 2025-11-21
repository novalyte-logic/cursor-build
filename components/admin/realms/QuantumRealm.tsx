import React from 'react';
import RealmWrapper from "./RealmWrapper";
import RealmSwitcher from "./RealmSwitcher";

export default function QuantumRealm() {
  return (
    <RealmWrapper bg="linear-gradient(180deg, #000015, #001b2e)">
      <RealmSwitcher />
      <h1 className="text-3xl font-bold mb-4">Quantum Realm</h1>
      <p className="text-text-secondary text-sm mb-10 max-w-lg">
        A dimension of pure data particles and infinite probability streams, where every possible state exists simultaneously until observed.
      </p>
       <div className="flex items-center justify-center pt-10">
        <div className="grid grid-cols-12 gap-2 opacity-50">
          {[...Array(144)].map((_, i) => (
            <div 
                key={i} 
                className="w-2 h-2 bg-electric-blue/60 animate-pulse"
                style={{ animationDelay: `${Math.random() * 2}s` }}
            ></div>
          ))}
        </div>
      </div>
    </RealmWrapper>
  );
}

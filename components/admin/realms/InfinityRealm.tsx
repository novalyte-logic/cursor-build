import React from 'react';
import RealmWrapper from "./RealmWrapper";
import RealmSwitcher from "./RealmSwitcher";

export default function InfinityRealm() {
  return (
    <RealmWrapper bg="linear-gradient(180deg, #000, #000)">
      <div className="absolute inset-0">
        {[...Array(100)].map((_, i) => (
            <div
                key={i}
                className="absolute w-px h-px bg-white rounded-full animate-pulse"
                style={{
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 5}s`,
                    animationDuration: `${2 + Math.random() * 3}s`,
                }}
            ></div>
        ))}
       </div>
      <RealmSwitcher />
      <h1 className="text-3xl font-bold mb-4">Infinity Realm</h1>
      <p className="text-text-secondary text-sm mb-10 max-w-lg">
        A theoretical space beyond standard computation, representing the endless potential for growth and the unknowable void.
      </p>
    </RealmWrapper>
  );
}

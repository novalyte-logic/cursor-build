import React from 'react';

export default function AiSigil() {
  const sigils = Array.from({ length: 15 });
  return (
    <>
      {sigils.map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-4 bg-electric-blue/50 rounded-full animate-[sigilFloat_5s_ease-in-out_infinite]"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        />
      ))}
    </>
  );
}

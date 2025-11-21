import React from 'react';

export default function AiDust() {
    const dusts = Array.from({ length: 50 });
    return (
        <>
        {dusts.map((_, i) => (
            <div key={i}
                className="absolute w-px h-px bg-electric-blue/70 rounded-full animate-[dustFloat_7s_linear_infinite]"
                style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 7}s`,
                }}
            />
        ))}
        </>
    );
}

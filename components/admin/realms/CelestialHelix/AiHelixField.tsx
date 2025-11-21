import React from 'react';
import AiHelix from "./AiHelix";
import AiSigil from "./AiSigil";
import AiDust from "./AiDust";

export default function AiHelixField() {
    return (
        <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
            <AiHelix />
            <AiSigil />
            <AiDust />
            <p className="text-text-secondary z-10 font-bold text-lg">Celestial Helix Field</p>
        </div>
    );
}

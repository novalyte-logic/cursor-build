import React from 'react';
import { NButton } from '../../components/NButton';
import { NCard } from '../../components/NCard';

const ProgramCard: React.FC<{ name: string; description: string; progress: number }> = ({ name, description, progress }) => (
    <NCard className="mb-4 hover:bg-[#1A1A1F] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue">
        <h4 className="font-ptsans text-xl sm:text-2xl text-text-white">{name}</h4>
        <p className="text-base sm:text-lg text-text-secondary my-2">{description}</p>
        <div className="w-full bg-novalyte-black rounded-full h-2.5 my-3">
            <div className="bg-electric-blue h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
        </div>
        <div className="text-right">
            <NButton>Continue</NButton>
        </div>
    </NCard>
);

export const PatientProgramsPage: React.FC = () => (
    <div className="flex flex-col gap-4">
        <h3 className="font-ptsans text-2xl sm:text-3xl text-text-white mb-2">Your <span className="text-electric-blue">Programs</span></h3>
        <ProgramCard name="Post-Concussion Recovery" description="A 12-week guided program to manage symptoms and support healing." progress={75} />
        <ProgramCard name="Cognitive Enhancement" description="Daily exercises to improve focus and memory." progress={40} />
    </div>
);
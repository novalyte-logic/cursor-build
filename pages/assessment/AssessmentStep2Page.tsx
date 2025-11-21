import React from 'react';
import { NCard } from '../../components/NCard';
import { NButton } from '../../components/NButton';
import { useNavigate } from 'react-router-dom';

const Checkbox: React.FC<{ label: string }> = ({ label }) => (
    <div className="flex items-center gap-3 bg-deep-graphite p-3 rounded-lg">
        <div className="h-5 w-5 rounded border-2 border-electric-blue flex-shrink-0"></div>
        <span className="text-text-white">{label}</span>
    </div>
);

export const AssessmentStep2Page: React.FC = () => {
    const navigate = useNavigate();
    return (
        <NCard className="w-full max-w-lg">
            <div className="flex flex-col gap-3">
                <Checkbox label="Headache" />
                <Checkbox label="Fatigue" />
                <Checkbox label="Dizziness" />
                <Checkbox label="Nausea" />
                <Checkbox label="Brain Fog" />
                <div className="pt-4">
                    <NButton onClick={() => navigate('/patient/assessment/step-3')}>Next</NButton>
                </div>
            </div>
        </NCard>
    );
};
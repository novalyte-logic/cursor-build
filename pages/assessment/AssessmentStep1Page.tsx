import React from 'react';
import { NCard } from '../../components/NCard';
import { NButton } from '../../components/NButton';
import { useNavigate } from 'react-router-dom';

const FormField: React.FC<{ label: string }> = ({ label }) => (
    <div className="w-full">
        <label className="block text-sm font-medium text-text-secondary mb-2">{label}</label>
        <div className="bg-deep-graphite p-3 rounded-lg border border-novalyte-black text-text-white">{label}</div>
    </div>
);

export const AssessmentStep1Page: React.FC = () => {
    const navigate = useNavigate();
    return (
        <NCard className="w-full max-w-lg">
            <div className="flex flex-col gap-4">
                <FormField label="Full Name" />
                <FormField label="Age" />
                <FormField label="Gender" />
                <div className="pt-4">
                    <NButton onClick={() => navigate('/patient/assessment/step-2')}>Next</NButton>
                </div>
            </div>
        </NCard>
    );
};
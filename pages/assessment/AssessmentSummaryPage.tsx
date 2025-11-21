import React from 'react';
import { NCard } from '../../components/NCard';
import { NButton } from '../../components/NButton';
import { useNavigate } from 'react-router-dom';

const SummaryItem: React.FC<{ label: string, value: string }> = ({ label, value }) => (
    <div className="py-2">
        <p className="text-sm text-text-secondary">{label}</p>
        <p className="text-text-white">{value}</p>
    </div>
);

export const AssessmentSummaryPage: React.FC = () => {
    const navigate = useNavigate();
    return (
        <NCard className="w-full max-w-lg">
            <SummaryItem label="Name" value="John Doe" />
            <SummaryItem label="Symptoms" value="Headache, Fatigue" />
            <SummaryItem label="Duration" value="1-4 weeks" />
            <SummaryItem label="Severity" value="Moderate" />
            <div className="pt-4">
                <NButton onClick={() => navigate('/patient')}>Finish</NButton>
            </div>
        </NCard>
    );
};
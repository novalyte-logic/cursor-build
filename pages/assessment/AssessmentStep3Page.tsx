import React from 'react';
import { NCard } from '../../components/NCard';
import { NButton } from '../../components/NButton';
import { useNavigate } from 'react-router-dom';

const RadioButton: React.FC<{ label: string, active?: boolean }> = ({ label, active }) => (
    <div className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer ${active ? 'bg-electric-blue/20 border-electric-blue' : 'bg-deep-graphite border-transparent'} border`}>
        <div className={`h-5 w-5 rounded-full border-2  flex-shrink-0 flex items-center justify-center ${active ? 'border-electric-blue' : 'border-text-secondary'}`}>
            {active && <div className="h-2.5 w-2.5 rounded-full bg-electric-blue"></div>}
        </div>
        <span className="text-text-white">{label}</span>
    </div>
);


export const AssessmentStep3Page: React.FC = () => {
    const navigate = useNavigate();
    return (
        <NCard className="w-full max-w-lg">
            <div className="flex flex-col gap-3">
                <RadioButton label="Under 1 week" />
                <RadioButton label="1-4 weeks" active={true} />
                <RadioButton label="1-3 months" />
                <RadioButton label="Over 3 months" />
                <div className="pt-4">
                    <NButton onClick={() => navigate('/patient/assessment/step-4')}>Next</NButton>
                </div>
            </div>
        </NCard>
    );
};
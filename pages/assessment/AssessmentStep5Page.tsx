import React from 'react';
import { NCard } from '../../components/NCard';
import { NButton } from '../../components/NButton';
import { useNavigate } from 'react-router-dom';

export const AssessmentStep5Page: React.FC = () => {
    const navigate = useNavigate();
    return (
        <NCard className="w-full max-w-lg">
            <label className="block text-sm font-medium text-text-secondary mb-2">Additional Notes</label>
            <div className="w-full h-40 bg-deep-graphite p-3 rounded-lg border border-novalyte-black text-text-secondary">
                Please describe any other relevant information...
            </div>
            <div className="pt-4">
                <NButton onClick={() => navigate('/patient/assessment/summary')}>Continue</NButton>
            </div>
        </NCard>
    );
};
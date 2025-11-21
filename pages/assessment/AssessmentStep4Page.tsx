import React from 'react';
import { NCard } from '../../components/NCard';
import { NButton } from '../../components/NButton';
import { useNavigate } from 'react-router-dom';

export const AssessmentStep4Page: React.FC = () => {
    const navigate = useNavigate();
    return (
        <NCard className="w-full max-w-lg">
             <label className="block text-sm font-medium text-text-secondary mb-4">Severity</label>
            <div className="relative h-2 bg-deep-graphite rounded-full flex items-center">
                <div className="absolute h-full w-2/3 bg-electric-blue rounded-full"></div>
                <div className="absolute h-5 w-5 bg-white rounded-full shadow-lg" style={{left: '66%'}}></div>
            </div>
            <div className="pt-8">
                <NButton onClick={() => navigate('/patient/assessment/step-5')}>Next</NButton>
            </div>
        </NCard>
    );
};
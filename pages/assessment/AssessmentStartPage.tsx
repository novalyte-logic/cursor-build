import React from 'react';
import { NCard } from '../../components/NCard';
import { NButton } from '../../components/NButton';
import { useNavigate } from 'react-router-dom';

export const AssessmentStartPage: React.FC = () => {
    const navigate = useNavigate();
    return (
        <NCard className="text-center w-full max-w-lg">
            <h3 className="font-ptsans text-2xl text-text-primary mb-4">Begin Your <span className="text-electric-blue">Assessment</span></h3>
            <p className="font-inter text-text-secondary mb-6">
                This short assessment helps Novalyte™ <span className="text-electric-blue">AI</span> understand your needs to provide a personalized experience.
            </p>
            <NButton onClick={() => navigate('/patient/assessment/step-1')}>Begin</NButton>
        </NCard>
    );
};
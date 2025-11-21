import React from 'react';
import { useNavigate } from 'react-router-dom';
import { NCard } from '../../components/NCard';
import { NButton } from '../../components/NButton';

const QuickAccessCard: React.FC<{ title: string; path: string }> = ({ title, path }) => {
    const navigate = useNavigate();
    return (
        <NCard
          className="hover:bg-[#1A1A1F] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
          onClick={() => navigate(path)}
        >
            <h4 className="font-ptsans text-xl sm:text-2xl text-text-white mb-4">{title}</h4>
            <NButton onClick={(e) => { e.stopPropagation(); navigate(path); }}>View</NButton>
        </NCard>
    );
};

export const PatientHomePage: React.FC = () => {
    const navigate = useNavigate();
    return (
        <div>
            <h3 className="font-ptsans text-2xl sm:text-3xl text-text-white mb-4">Welcome <span className="text-electric-blue">Back</span></h3>
            <div className="grid md:grid-cols-3 gap-6 mb-6">
                <QuickAccessCard title="Your Programs" path="/patient/programs" />
                <QuickAccessCard title="Appointments" path="/patient/appointments" />
                <QuickAccessCard title="Messages" path="/patient/messages" />
            </div>
            <div className="text-center">
                <NButton onClick={() => navigate('/patient/assessment/start')}>Start New Assessment</NButton>
            </div>
        </div>
    );
};
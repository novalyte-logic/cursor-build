import React from 'react';
import { NButton } from '../../components/NButton';
import { NCard } from '../../components/NCard';

const AppointmentCard: React.FC<{ date: string; time: string; provider: string }> = ({ date, time, provider }) => (
    <NCard className="mb-4">
        <div className="flex justify-between items-center">
            <div>
                <p className="font-ptsans text-lg sm:text-xl text-text-white">{date}</p>
                <p className="text-base text-text-secondary">{time}</p>
                <p className="text-base text-text-secondary">Provider: {provider}</p>
            </div>
            <NButton>View Details</NButton>
        </div>
    </NCard>
);

export const PatientAppointmentsPage: React.FC = () => (
    <div className="flex flex-col gap-4">
        <h3 className="font-ptsans text-2xl sm:text-3xl text-text-white mb-2">Your <span className="text-electric-blue">Appointments</span></h3>
        <AppointmentCard date="August 5, 2024" time="10:30 AM" provider="Dr. Evelyn Reed" />
        <AppointmentCard date="August 19, 2024" time="02:00 PM" provider="Dr. Samuel Chen" />
        <AppointmentCard date="September 2, 2024" time="11:00 AM" provider="Dr. Evelyn Reed" />
    </div>
);
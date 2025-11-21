import React from 'react';
import { NButton } from '../../components/NButton';
import { NCard } from '../../components/NCard';

const ProfileSection: React.FC<{ title: React.ReactNode; children: React.ReactNode }> = ({ title, children }) => (
    <div className="mb-6">
        <h4 className="font-ptsans text-xl sm:text-2xl text-text-white mb-3">{title}</h4>
        <NCard>
            {children}
        </NCard>
    </div>
);

const InfoRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
    <div className="py-3 border-b border-cold-steel text-base">
        <span className="text-text-secondary">{label}: </span>
        <span className="text-text-white">{value}</span>
    </div>
);

export const PatientProfilePage: React.FC = () => (
    <div>
        <ProfileSection title={<>Basic <span className="text-electric-blue">Information</span></>}>
            <InfoRow label="Name" value="John Doe" />
            <InfoRow label="Email" value="john.doe@email.com" />
            <InfoRow label="Member Since" value="Jan 2023" />
        </ProfileSection>

        <ProfileSection title={<>Account <span className="text-electric-blue">Settings</span></>}>
            <div className="flex flex-col sm:flex-row gap-4">
                <NButton>Change Password</NButton>
                <NButton>Update Contact Info</NButton>
                <NButton>Logout</NButton>
            </div>
        </ProfileSection>
    </div>
);
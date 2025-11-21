import React from 'react';
import { NButton } from '../../components/NButton';
import { NCard } from '../../components/NCard';

const MessageThreadCard: React.FC<{ from: string; preview: string; time: string }> = ({ from, preview, time }) => (
    <NCard className="mb-4 hover:bg-[#1A1A1F] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue">
        <div className="flex justify-between items-center">
            <div>
                <p className="font-ptsans text-lg sm:text-xl text-text-white">{from}</p>
                <p className="text-base text-text-secondary truncate max-w-xs">{preview}</p>
            </div>
            <div className="text-right">
                <p className="text-sm text-text-tertiary mb-2">{time}</p>
                <NButton>Open</NButton>
            </div>
        </div>
    </NCard>
);

export const PatientMessagesPage: React.FC = () => (
    <div className="flex flex-col gap-4">
        <h3 className="font-ptsans text-2xl sm:text-3xl text-text-white mb-2">Your <span className="text-electric-blue">Messages</span></h3>
        <MessageThreadCard from="Dr. Evelyn Reed" preview="Just checking in on your progress. Let me know..." time="2 hours ago" />
        <MessageThreadCard from="Clinic Support" preview="Your appointment on Aug 19 is confirmed." time="Yesterday" />
        <MessageThreadCard from="Dr. Samuel Chen" preview="Regarding your latest scan results..." time="3 days ago" />
    </div>
);
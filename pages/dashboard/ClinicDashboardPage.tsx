import React, { useState, useEffect } from 'react';
import { StatCard } from '../../components/dashboard-widgets/StatCard';
import { MetricCard } from '../../components/dashboard-widgets/MetricCard';
import { MiniTrend } from '../../components/dashboard-widgets/MiniTrend';
import { DataTable } from '../../components/dashboard-widgets/DataTable';
import NCardSkeleton from '../../components/skeletons/NCardSkeleton';
import NSkeleton from '../../components/skeletons/NSkeleton';

// Placeholder for an icon
const PlaceholderIcon = () => <div className="w-5 h-5 bg-deep-graphite rounded-md"></div>;

const DashboardSkeleton: React.FC = () => (
    <div className="flex flex-col gap-8">
        <div>
            <NSkeleton className="h-8 w-1/4 mb-4" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <NCardSkeleton />
                <NCardSkeleton />
                <NCardSkeleton />
                <NCardSkeleton />
            </div>
        </div>
        <div>
            <NSkeleton className="h-8 w-1/5 mb-4" />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <NCardSkeleton />
                <NCardSkeleton />
            </div>
        </div>
    </div>
);


export const ClinicDashboardPage: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(timer);
  }, []);

  const recentAppointmentsColumns = ["Patient", "Service", "Time", "Status"];
  const recentAppointmentsRows = [
    { "Patient": "John Smith", "Service": "Testosterone Follow-Up", "Time": "09:00 AM", "Status": "Completed" },
    { "Patient": "Marco Diaz", "Service": "IV Therapy", "Time": "10:30 AM", "Status": "In Progress" },
    { "Patient": "Emily Chen", "Service": "Consultation", "Time": "12:00 PM", "Status": "Scheduled" }
  ];

  if (loading) return <DashboardSkeleton />;

  return (
    <div className="flex flex-col gap-8">
      {/* TOP SECTION — “Today’s Snapshot” */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-ptsans text-text-white mb-4">Today’s <span className="text-electric-blue">Snapshot</span></h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard title="Active Patients" value="128" icon={<PlaceholderIcon />} />
          <StatCard title="Today’s Appointments" value="22" icon={<PlaceholderIcon />} />
          <StatCard title="New Messages" value="14" icon={<PlaceholderIcon />} />
          <StatCard title="Program Enrollments" value="7" icon={<PlaceholderIcon />} />
        </div>
      </div>

      {/* SECOND SECTION — KPI OVERVIEW */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-ptsans text-text-white mb-4"><span className="text-electric-blue">KPI</span> Overview</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <MetricCard
            title="Monthly Revenue"
            value="$42,900"
            subtitle="+12% vs last month"
            footer="Updated 2h ago"
          />
          <MetricCard
            title="Treatment Program Completion"
            value="76%"
            subtitle="Across all active programs"
            footer="Updated 30m ago"
          />
        </div>
      </div>

      {/* THIRD SECTION — Trends */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-ptsans text-text-white mb-4"><span className="text-electric-blue">Trends</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <MiniTrend title="Patient Growth" trend="up" />
          <MiniTrend title="No-Show Rate" trend="down" />
          <MiniTrend title="Appointment Volume" trend="up" />
        </div>
      </div>

      {/* FOURTH SECTION — Data Table */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-ptsans text-text-white mb-4">Recent <span className="text-electric-blue">Appointments</span></h2>
        <DataTable columns={recentAppointmentsColumns} rows={recentAppointmentsRows} />
      </div>
    </div>
  );
};

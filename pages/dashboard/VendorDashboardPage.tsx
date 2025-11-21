import React, { useState, useEffect } from 'react';
import { StatCard } from '../../components/dashboard-widgets/StatCard';
import { MetricCard } from '../../components/dashboard-widgets/MetricCard';
import { MiniTrend } from '../../components/dashboard-widgets/MiniTrend';
import { DataTable } from '../../components/dashboard-widgets/DataTable';
import NCardSkeleton from '../../components/skeletons/NCardSkeleton';
import NSkeleton from '../../components/skeletons/NSkeleton';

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

export const VendorDashboardPage: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(timer);
  }, []);
  
  const recentOrdersColumns = ["Order ID", "Clinic", "Product", "Status", "Total"];
  const recentOrdersRows = [
    { "Order ID": "NV-2311", "Clinic": "Elite Men's Clinic", "Product": "IV Infusion Kit", "Status": "Shipped", "Total": "$450" },
    { "Order ID": "NV-2308", "Clinic": "Prime Regen Center", "Product": "Cryo Chamber Add-On", "Status": "Processing", "Total": "$2,900" },
    { "Order ID": "NV-2299", "Clinic": "Hormone Health LA", "Product": "Testosterone Panels (x12)", "Status": "Delivered", "Total": "$1,320" }
  ];
  
  if (loading) return <DashboardSkeleton />;

  return (
    <div className="flex flex-col gap-8">
      {/* Section 1: Vendor Overview */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-ptsans text-text-white mb-4">Vendor <span className="text-electric-blue">Overview</span></h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard title="Active Products" value="54" />
          <StatCard title="Pending Orders" value="19" />
          <StatCard title="New Inquiries" value="8" />
          <StatCard title="Fulfillment Rate" value="92%" />
        </div>
      </div>

      {/* Section 2: Sales Performance */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-ptsans text-text-white mb-4">Sales <span className="text-electric-blue">Performance</span></h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <MetricCard
            title="Monthly Revenue"
            value="$78,400"
            subtitle="+9% vs last month"
            footer="Updated 1h ago"
          />
          <MetricCard
            title="Order Completion Rate"
            value="94%"
            subtitle="Across all partner clinics"
            footer="Updated 20m ago"
          />
        </div>
      </div>

      {/* Section 3: Trends */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-ptsans text-text-white mb-4"><span className="text-electric-blue">Trends</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <MiniTrend title="Product Views" trend="up" />
          <MiniTrend title="Conversion Rate" trend="neutral" />
          <MiniTrend title="Return Requests" trend="down" />
        </div>
      </div>

      {/* Section 4: Recent Orders */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-ptsans text-text-white mb-4">Recent <span className="text-electric-blue">Orders</span></h2>
        <DataTable columns={recentOrdersColumns} rows={recentOrdersRows} />
      </div>
    </div>
  );
};

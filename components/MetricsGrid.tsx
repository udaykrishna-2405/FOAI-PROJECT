
import React from 'react';
import { DashboardStats } from '../types';
import { UsersIcon, FileTextIcon, BarChartIcon, CalendarIcon } from './icons';

interface MetricsGridProps {
  stats: DashboardStats | null;
  loading: boolean;
}

const MetricCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode; loading: boolean }> = ({ title, value, icon, loading }) => {
    return (
        <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-[1.02]">
            <div className="flex items-start justify-between">
                <div>
                    <h3 className="text-sm font-medium text-gray-600 uppercase tracking-wider">{title}</h3>
                    {loading ? (
                        <div className="h-9 w-24 bg-gray-200 rounded-md animate-pulse mt-2"></div>
                    ) : (
                        <p className="text-3xl font-bold text-gray-800 mt-2">{value}</p>
                    )}
                </div>
                <div className="bg-primary/20 text-primary p-3 rounded-full">
                    {icon}
                </div>
            </div>
        </div>
    );
};


const MetricsGrid: React.FC<MetricsGridProps> = ({ stats, loading }) => {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard title="Active Users (Real-time)" value={stats?.activeUsers ?? 0} icon={<UsersIcon className="h-6 w-6"/>} loading={loading} />
        <MetricCard title="Total Posts" value={stats?.totalPosts ?? 0} icon={<FileTextIcon className="h-6 w-6"/>} loading={loading} />
        <MetricCard title="Engagement Rate" value={`${stats?.engagementRate ?? 0}%`} icon={<BarChartIcon className="h-6 w-6"/>} loading={loading} />
        <MetricCard title="Scheduled Posts" value={stats?.scheduled ?? 0} icon={<CalendarIcon className="h-6 w-6"/>} loading={loading} />
    </div>
  );
};

export default MetricsGrid;

import React, { useState, useEffect, useCallback } from 'react';
import MetricsGrid from '../components/MetricsGrid';
import FeatureCard from '../components/FeatureCard';
import PageShell from '../components/PageShell';
import { getDashboardStats } from '../services/geminiService';
import { DashboardStats } from '../types';
import { BrainCircuitIcon, FileTextIcon, CalendarIcon, BarChartIcon, UploadCloudIcon, RepeatIcon, ZapIcon } from '../components/icons';

const features = [
  {
    title: 'Brand Voice AI',
    description: 'Analyze your content to define a consistent and powerful brand voice.',
    link: '/brand-voice',
    icon: <BrainCircuitIcon className="h-6 w-6" />,
  },
  {
    title: 'AI Draft Generator',
    description: 'Generate multiple content variants from a single prompt. Never start from scratch again.',
    link: '/draft-generator',
    icon: <FileTextIcon className="h-6 w-6" />,
  },
  {
    title: 'Smart Content Planner',
    description: 'Create a data-driven content schedule tailored to your audience and goals.',
    link: '/smart-planner',
    icon: <CalendarIcon className="h-6 w-6" />,
  },
  {
    title: 'Real-Time Trend Miner',
    description: 'Discover emerging topics and capitalize on trends before they peak.',
    link: '/trend-miner',
    icon: <BarChartIcon className="h-6 w-6" />,
  },
  {
    title: 'Analytics Learner',
    description: 'Upload your analytics data and get actionable, AI-powered insights.',
    link: '/analytics-learner',
    icon: <UploadCloudIcon className="h-6 w-6" />,
  },
  {
    title: 'Repurpose Studio',
    description: 'Turn one piece of content into multiple formats for different platforms.',
    link: '/repurpose-studio',
    icon: <RepeatIcon className="h-6 w-6" />,
  },
  {
    title: 'Analyze & Predict',
    description: 'Score your content drafts and get optimization tips before you publish.',
    link: '/analyze-predict',
    icon: <ZapIcon className="h-6 w-6" />,
  },
];

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchStats = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getDashboardStats();
      setStats(data);
    } catch (error) {
      console.error("Failed to fetch dashboard stats:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 15000); // Refresh stats every 15 seconds
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  return (
    <PageShell
      title="Dashboard"
      subtitle="Your command center for AI-driven content strategy. Get a real-time overview of your performance and access powerful tools."
    >
      <div className="space-y-12">
        <section>
          <h2 className="text-2xl font-bold text-gray-700 mb-4">Real-Time Analytics</h2>
          <MetricsGrid stats={stats} loading={!stats} />
        </section>
        
        <section>
          <h2 className="text-2xl font-bold text-gray-700 mb-4">Content Tools</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {features.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </section>
      </div>
    </PageShell>
  );
};

export default Dashboard;

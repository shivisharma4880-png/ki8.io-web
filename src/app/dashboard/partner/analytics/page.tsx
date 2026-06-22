'use client';

import { Sidebar } from '@/components/layout/Sidebar/Sidebar';
import { StatsCard } from '@/components/dashboard/StatsCard/StatsCard';
import { TrustScore } from '@/components/dashboard/TrustScore/TrustScore';
import { useDashboardStats } from '@/lib/hooks/useDashboardStats';
import { Scan, BarChart3, AlertCircle, CheckCircle2 } from 'lucide-react';
import { ErrorBoundary } from '@/components/shared/ErrorBoundary/ErrorBoundary';

export default function AnalyticsPage() {
  const { stats, loading: statsLoading } = useDashboardStats();

  return (
    <ErrorBoundary>
      <div className="flex min-h-screen bg-bg-dark">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-heading font-bold mb-2">Analytics</h1>
              <p className="text-text-muted">View performance metrics and analytics</p>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <StatsCard
                title="Total Scans"
                value={statsLoading ? '...' : stats?.totalScans || 0}
                icon={<Scan size={24} />}
                variant="primary"
              />
              <StatsCard
                title="Trust Score"
                value={statsLoading ? '...' : `${stats?.trustScore || 0}%`}
                icon={<BarChart3 size={24} />}
                variant="success"
              />
              <StatsCard
                title="Failed APIs"
                value={statsLoading ? '...' : stats?.failedApiRequests || 0}
                icon={<AlertCircle size={24} />}
                variant="error"
              />
              <StatsCard
                title="Success Rate"
                value={statsLoading ? '...' : `${stats?.successRate || 0}%`}
                icon={<CheckCircle2 size={24} />}
                variant="success"
              />
            </div>

            {/* Trust Score Chart */}
            <div className="max-w-4xl">
              <TrustScore />
            </div>
          </div>
        </main>
      </div>
    </ErrorBoundary>
  );
}

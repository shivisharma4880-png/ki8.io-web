'use client';

import { Sidebar } from '@/components/layout/Sidebar/Sidebar';
import { StatsCard } from '@/components/dashboard/StatsCard/StatsCard';
import { useDashboardStats } from '@/lib/hooks/useDashboardStats';
import { Activity, AlertTriangle, TrendingUp, Server, Clock, Zap } from 'lucide-react';
import { ErrorBoundary } from '@/components/shared/ErrorBoundary/ErrorBoundary';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card/Card';

export default function OpsDashboard() {
  const { stats, loading: statsLoading } = useDashboardStats();

  return (
    <ErrorBoundary>
      <div className="flex min-h-screen bg-bg-dark">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-heading font-bold mb-2">Operations Dashboard</h1>
              <p className="text-text-muted">Monitor system health and API performance</p>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <StatsCard
                title="System Status"
                value="Operational"
                icon={<Server size={24} />}
                variant="success"
              />
              <StatsCard
                title="API Uptime"
                value={statsLoading ? '...' : '99.9%'}
                icon={<Activity size={24} />}
                variant="success"
              />
              <StatsCard
                title="Failed Requests"
                value={statsLoading ? '...' : stats?.failedApiRequests || 0}
                icon={<AlertTriangle size={24} />}
                variant="error"
              />
              <StatsCard
                title="Success Rate"
                value={statsLoading ? '...' : `${stats?.successRate || 0}%`}
                icon={<TrendingUp size={24} />}
                variant="success"
              />
            </div>

            {/* System Health Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <Card>
                <CardHeader>
                  <CardTitle>API Endpoints Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-bg-dark rounded-lg">
                      <span className="text-text-main">/v1/code/generate</span>
                      <span className="text-green-400 text-sm">✓ Healthy</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-bg-dark rounded-lg">
                      <span className="text-text-main">/v1/code/decode</span>
                      <span className="text-green-400 text-sm">✓ Healthy</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-bg-dark rounded-lg">
                      <span className="text-text-main">/v1/code/verify</span>
                      <span className="text-green-400 text-sm">✓ Healthy</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Alerts</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="p-3 bg-bg-dark rounded-lg border border-border">
                      <p className="text-sm text-text-muted">No active alerts</p>
                      <p className="text-xs text-text-muted mt-1">All systems operating normally</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Performance Metrics */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Performance Metrics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-bg-dark rounded-lg">
                      <div className="flex items-center gap-3">
                        <Zap className="text-primary" size={20} />
                        <span className="text-text-main">Average Response Time</span>
                      </div>
                      <span className="text-text-main font-medium">45ms</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-bg-dark rounded-lg">
                      <div className="flex items-center gap-3">
                        <Clock className="text-primary" size={20} />
                        <span className="text-text-main">Peak Response Time</span>
                      </div>
                      <span className="text-text-main font-medium">120ms</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-bg-dark rounded-lg">
                      <div className="flex items-center gap-3">
                        <Activity className="text-primary" size={20} />
                        <span className="text-text-main">Requests per Minute</span>
                      </div>
                      <span className="text-text-main font-medium">1,234</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>System Resources</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-text-muted">CPU Usage</span>
                        <span className="text-sm text-text-main">45%</span>
                      </div>
                      <div className="w-full bg-bg-dark rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: '45%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-text-muted">Memory Usage</span>
                        <span className="text-sm text-text-main">62%</span>
                      </div>
                      <div className="w-full bg-bg-dark rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: '62%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-text-muted">Disk Usage</span>
                        <span className="text-sm text-text-main">38%</span>
                      </div>
                      <div className="w-full bg-bg-dark rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: '38%' }}></div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </ErrorBoundary>
  );
}

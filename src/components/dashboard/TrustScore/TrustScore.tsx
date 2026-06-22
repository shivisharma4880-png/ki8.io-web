'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card/Card';
import { useDashboardStats } from '@/lib/hooks/useDashboardStats';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function TrustScore() {
  const { stats, loading } = useDashboardStats();

  // Mock historical data for chart
  const historicalData = [
    { date: 'Jan', score: 92 },
    { date: 'Feb', score: 94 },
    { date: 'Mar', score: 93 },
    { date: 'Apr', score: 95 },
    { date: 'May', score: 96 },
    { date: 'Jun', score: stats?.trustScore || 95 },
  ];

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>API Trust Score</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-text-muted">Loading...</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>API Trust Score</CardTitle>
        <div className="mt-2">
          <span className="text-4xl font-heading font-bold text-primary">
            {stats?.trustScore || 0}%
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={historicalData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#222" />
              <XAxis dataKey="date" stroke="#888" />
              <YAxis stroke="#888" domain={[85, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0F0F10',
                  border: '1px solid #222',
                  color: '#FFFFFF',
                }}
              />
              <Line
                type="monotone"
                dataKey="score"
                stroke="#CCFF00"
                strokeWidth={2}
                dot={{ fill: '#CCFF00', r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

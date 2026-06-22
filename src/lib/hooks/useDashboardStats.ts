import { useState, useEffect } from 'react';
import { DashboardStats } from '@/types/dashboard';
import { dashboardAPI } from '@/lib/api/dashboard';

export function useDashboardStats() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchStats() {
      try {
        setLoading(true);
        setError(null);
        const data = await dashboardAPI.getStats();
        if (!cancelled) {
          setStats(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err : new Error('Failed to fetch dashboard stats'));
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchStats();
  }, []);

  return {
    stats,
    loading,
    error,
    refetch: () => {
      setLoading(true);
      dashboardAPI.getStats().then(setStats).catch(setError).finally(() => setLoading(false));
    },
  };
}

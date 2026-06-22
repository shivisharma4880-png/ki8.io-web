import { useState, useEffect } from 'react';
import { Scan, ScanFilters } from '@/types/scan';
import { scanAPI } from '@/lib/api/scans';

export function useScans(filters?: ScanFilters) {
  const [scans, setScans] = useState<Scan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchScans() {
      try {
        setLoading(true);
        setError(null);
        const data = await scanAPI.list(filters);
        if (!cancelled) {
          setScans(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err : new Error('Failed to fetch scans'));
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchScans();
  }, [filters?.assetId, filters?.deviceId, filters?.startDate?.getTime(), filters?.endDate?.getTime()]);

  return {
    scans,
    loading,
    error,
    refetch: () => {
      setLoading(true);
      scanAPI.list(filters).then(setScans).catch(setError).finally(() => setLoading(false));
    },
  };
}

export function useAssetScans(assetId: string | null) {
  return useScans(assetId ? { assetId } : undefined);
}

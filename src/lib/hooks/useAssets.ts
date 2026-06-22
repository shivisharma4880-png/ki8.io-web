import { useState, useEffect } from 'react';
import { Asset, AssetFilters } from '@/types/asset';
import { assetAPI } from '@/lib/api/assets';

export function useAssets(filters?: AssetFilters) {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchAssets() {
      try {
        setLoading(true);
        setError(null);
        const data = await assetAPI.list(filters);
        if (!cancelled) {
          setAssets(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err : new Error('Failed to fetch assets'));
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchAssets();

    return () => {
      cancelled = true;
    };
  }, [filters?.status, filters?.search]);

  const createAsset = async (data: Parameters<typeof assetAPI.create>[0]) => {
    try {
      const newAsset = await assetAPI.create(data);
      setAssets(prev => [...prev, newAsset]);
      return newAsset;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to create asset'));
      throw err;
    }
  };

  const updateAsset = async (id: string, data: Partial<Asset>) => {
    try {
      const updated = await assetAPI.update(id, data);
      setAssets(prev => prev.map(a => a.id === id ? updated : a));
      return updated;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to update asset'));
      throw err;
    }
  };

  const deleteAsset = async (id: string) => {
    try {
      await assetAPI.delete(id);
      setAssets(prev => prev.filter(a => a.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to delete asset'));
      throw err;
    }
  };

  return {
    assets,
    loading,
    error,
    createAsset,
    updateAsset,
    deleteAsset,
    refetch: () => {
      setLoading(true);
      assetAPI.list(filters).then(setAssets).catch(setError).finally(() => setLoading(false));
    },
  };
}

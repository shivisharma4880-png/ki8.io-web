'use client';

import { useState } from 'react';
import { Search, Package, PackageCheck } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card/Card';
import { Input } from '@/components/ui/Input/Input';
import { Select } from '@/components/ui/Select/Select';
import { Badge } from '@/components/ui/Badge/Badge';
import { useAssets } from '@/lib/hooks/useAssets';
import { Asset } from '@/types/asset';
import { format } from 'date-fns';

interface AssetListProps {
  onAssetSelect?: (asset: Asset) => void;
  selectedAssetId?: string;
}

export function AssetList({ onAssetSelect, selectedAssetId }: AssetListProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  
  const { assets, loading } = useAssets({
    search: search || undefined,
    status: statusFilter !== 'all' ? statusFilter : undefined,
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Active Assets</CardTitle>
        <div className="flex gap-4 mt-4">
          <Input
            placeholder="Search assets..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1"
          />
          <Select
            options={[
              { value: 'all', label: 'All Status' },
              { value: 'active', label: 'Active' },
              { value: 'inactive', label: 'Inactive' },
            ]}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | 'active' | 'inactive')}
            className="w-40"
          />
        </div>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="text-center py-8 text-text-muted">Loading assets...</div>
        ) : assets.length === 0 ? (
          <div className="text-center py-8 text-text-muted">No assets found</div>
        ) : (
          <div className="space-y-2">
            {assets.map((asset) => (
              <div
                key={asset.id}
                onClick={() => onAssetSelect?.(asset)}
                className={`
                  p-4 border border-border rounded-lg cursor-pointer transition-all
                  hover:border-primary hover:bg-primary/5
                  ${selectedAssetId === asset.id ? 'border-primary bg-primary/10' : ''}
                `}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    {asset.status === 'active' ? (
                      <PackageCheck className="text-primary mt-1" size={20} />
                    ) : (
                      <Package className="text-text-muted mt-1" size={20} />
                    )}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium text-text-main">{asset.name}</h4>
                        <Badge variant={asset.status === 'active' ? 'success' : 'default'}>
                          {asset.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-text-muted">ID: {asset.id}</p>
                      {asset.metadata?.category && (
                        <p className="text-xs text-text-muted mt-1">
                          Category: {asset.metadata.category}
                        </p>
                      )}
                      <p className="text-xs text-text-muted mt-1">
                        Created: {format(new Date(asset.createdAt), 'MMM d, yyyy')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card/Card';
import { Badge } from '@/components/ui/Badge/Badge';
import { useAssetScans } from '@/lib/hooks/useScans';
import { Asset } from '@/types/asset';
import { format } from 'date-fns';
import { CheckCircle2, XCircle, MapPin, Smartphone } from 'lucide-react';
import { useMemo } from 'react';

interface ScanHistoryProps {
  asset: Asset | null;
}

export function ScanHistory({ asset }: ScanHistoryProps) {
  const { scans, loading } = useAssetScans(asset?.id || null);

  // Sort scans by timestamp (newest first) to match the image format
  const sortedScans = useMemo(() => {
    return [...scans].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }, [scans]);

  if (!asset) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Scan History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-text-muted">
            Select an asset to view scan history
          </div>
        </CardContent>
      </Card>
    );
  }

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Scan History - {asset.name}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-text-muted">Loading scans...</div>
        </CardContent>
      </Card>
    );
  }

  if (scans.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Scan History - {asset.name}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-text-muted">
            No scan history available for this asset
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Scan History - {asset.name}</CardTitle>
        <p className="text-sm text-text-muted mt-2">
          Total scans: {scans.length}
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sortedScans.map((scan, index) => (
            <div
              key={scan.id}
              className="border-l-2 border-border pl-4 pb-4 relative"
            >
              {index < sortedScans.length - 1 && (
                <div className="absolute left-[-5px] top-6 bottom-[-16px] w-0.5 bg-border" />
              )}
              <div className="flex items-start gap-3">
                <div className="mt-1 flex-shrink-0">
                  {scan.success ? (
                    <CheckCircle2 className="text-green-400" size={20} />
                  ) : (
                    <XCircle className="text-red-400" size={20} />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span className="font-medium text-text-main">
                      Scan #{sortedScans.length - index}
                    </span>
                    <Badge variant={scan.success ? 'success' : 'error'}>
                      {scan.success ? 'Success' : 'Failed'}
                    </Badge>
                    {scan.trustScore && (
                      <Badge variant="primary">
                        {Math.round(scan.trustScore * 100)}% Trust
                      </Badge>
                    )}
                  </div>
                  <div className="space-y-1.5 text-sm">
                    <div className="text-text-muted">
                      {format(new Date(scan.timestamp), 'MMM d, yyyy HH:mm:ss')}
                    </div>
                    <div className="flex items-center gap-2 text-text-muted">
                      <Smartphone size={14} className="flex-shrink-0" />
                      <span>{scan.deviceId}</span>
                      {scan.deviceName && scan.deviceName !== scan.deviceId && (
                        <span className="text-xs">({scan.deviceName})</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-text-muted">
                      <MapPin size={14} className="flex-shrink-0" />
                      <span>
                        {scan.location.site || scan.location.address || 'Unknown Location'}
                      </span>
                      {scan.location.country && (
                        <span className="text-xs">({scan.location.country})</span>
                      )}
                    </div>
                    {scan.location.lat !== undefined && scan.location.lon !== undefined && (
                      <div className="text-xs text-text-muted pt-1">
                        Coordinates: {scan.location.lat.toFixed(4)}, {scan.location.lon.toFixed(4)}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

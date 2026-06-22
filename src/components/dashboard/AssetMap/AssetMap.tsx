'use client';

import { useEffect, useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card/Card';
import { useAssetScans } from '@/lib/hooks/useScans';
import { Asset } from '@/types/asset';
import dynamic from 'next/dynamic';
import { format } from 'date-fns';

// Dynamically import Leaflet to avoid SSR issues
const MapContainer = dynamic(
  () => import('react-leaflet').then((mod) => mod.MapContainer),
  { ssr: false }
);
const TileLayer = dynamic(
  () => import('react-leaflet').then((mod) => mod.TileLayer),
  { ssr: false }
);
const Marker = dynamic(
  () => import('react-leaflet').then((mod) => mod.Marker),
  { ssr: false }
);
const Popup = dynamic(
  () => import('react-leaflet').then((mod) => mod.Popup),
  { ssr: false }
);
const Polyline = dynamic(
  () => import('react-leaflet').then((mod) => mod.Polyline),
  { ssr: false }
);
const CircleMarker = dynamic(
  () => import('react-leaflet').then((mod) => mod.CircleMarker),
  { ssr: false }
);

interface AssetMapProps {
  asset: Asset | null;
}

export function AssetMap({ asset }: AssetMapProps) {
  const { scans, loading } = useAssetScans(asset?.id || null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!asset) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Asset Journey Map</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-96 flex items-center justify-center text-text-muted">
            Select an asset to view its journey on the map
          </div>
        </CardContent>
      </Card>
    );
  }

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Asset Journey Map</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-96 flex items-center justify-center text-text-muted">
            Loading scan data...
          </div>
        </CardContent>
      </Card>
    );
  }

  if (scans.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Asset Journey Map</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-96 flex items-center justify-center text-text-muted">
            No scan data available for this asset
          </div>
        </CardContent>
      </Card>
    );
  }

  // Calculate center point
  const centerLat = scans.reduce((sum, scan) => sum + scan.location.lat, 0) / scans.length;
  const centerLon = scans.reduce((sum, scan) => sum + scan.location.lon, 0) / scans.length;

  // Create polyline coordinates (ordered by timestamp)
  const sortedScans = [...scans].sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
  const polylineCoords = sortedScans.map(scan => [scan.location.lat, scan.location.lon] as [number, number]);

  // Calculate total distance traveled (approximate)
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  let totalDistance = 0;
  for (let i = 1; i < sortedScans.length; i++) {
    totalDistance += calculateDistance(
      sortedScans[i - 1].location.lat,
      sortedScans[i - 1].location.lon,
      sortedScans[i].location.lat,
      sortedScans[i].location.lon
    );
  }

  if (!isMounted) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Asset Journey Map - {asset.name}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-96 flex items-center justify-center text-text-muted">
            Loading map...
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Asset Journey Map - {asset.name}</CardTitle>
        <div className="mt-2 flex flex-wrap gap-4 text-sm">
          <div className="text-text-muted">
            <span className="font-medium text-text-main">Total Scans:</span> {scans.length}
          </div>
          <div className="text-text-muted">
            <span className="font-medium text-text-main">Journey Distance:</span> {totalDistance.toFixed(2)} km
          </div>
          <div className="text-text-muted">
            <span className="font-medium text-text-main">Locations:</span> {new Set(scans.map(s => s.location.site || s.location.address || 'Unknown')).size}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-96 rounded-lg overflow-hidden border border-border relative">
          <MapContainer
            center={[centerLat, centerLon]}
            zoom={3}
            style={{ height: '100%', width: '100%', zIndex: 0 }}
            key={`map-${asset.id}-${scans.length}`}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {/* Journey Path */}
            <Polyline
              positions={polylineCoords}
              pathOptions={{ 
                color: '#CCFF00', 
                weight: 4,
                opacity: 0.8
              }}
            />
            {/* Start Marker */}
            {sortedScans.length > 0 && (
              <CircleMarker
                center={[sortedScans[0].location.lat, sortedScans[0].location.lon]}
                radius={8}
                pathOptions={{ color: '#00FF00', fillColor: '#00FF00', fillOpacity: 1, weight: 2 }}
              >
                <Popup>
                  <div className="text-sm">
                    <p className="font-bold mb-1 text-green-600">📍 Start Point</p>
                    <p className="text-gray-600">
                      {format(sortedScans[0].timestamp, 'MMM d, yyyy HH:mm:ss')}
                    </p>
                    <p className="text-gray-600">Device: {sortedScans[0].deviceId}</p>
                    {sortedScans[0].location.site && (
                      <p className="text-gray-600">Site: {sortedScans[0].location.site}</p>
                    )}
                    {sortedScans[0].location.address && (
                      <p className="text-gray-600">{sortedScans[0].location.address}</p>
                    )}
                  </div>
                </Popup>
              </CircleMarker>
            )}
            {/* Scan Markers */}
            {sortedScans.map((scan, index) => (
              <CircleMarker
                key={scan.id}
                center={[scan.location.lat, scan.location.lon]}
                radius={10}
                pathOptions={{ 
                  color: scan.success ? '#CCFF00' : '#FF0000', 
                  fillColor: scan.success ? '#CCFF00' : '#FF0000', 
                  fillOpacity: 0.7,
                  weight: 2
                }}
              >
                <Popup>
                  <div className="text-sm min-w-[200px]">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-bold text-lg">#{index + 1}</span>
                      <span className={`px-2 py-0.5 rounded text-xs ${scan.success ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                        {scan.success ? 'Success' : 'Failed'}
                      </span>
                    </div>
                    <div className="space-y-1 text-gray-600">
                      <p>
                        <span className="font-medium">Time:</span> {format(scan.timestamp, 'MMM d, yyyy HH:mm:ss')}
                      </p>
                      <p>
                        <span className="font-medium">Device:</span> {scan.deviceId}
                        {scan.deviceName && ` (${scan.deviceName})`}
                      </p>
                      {scan.location.site && (
                        <p>
                          <span className="font-medium">Site:</span> {scan.location.site}
                        </p>
                      )}
                      {scan.location.address && (
                        <p>
                          <span className="font-medium">Location:</span> {scan.location.address}
                        </p>
                      )}
                      {scan.location.country && (
                        <p>
                          <span className="font-medium">Country:</span> {scan.location.country}
                        </p>
                      )}
                      {scan.trustScore && (
                        <p>
                          <span className="font-medium">Trust Score:</span> {(scan.trustScore * 100).toFixed(1)}%
                        </p>
                      )}
                      {index > 0 && (
                        <p className="text-xs text-gray-500 mt-2 pt-2 border-t border-gray-700">
                          Distance from previous: {calculateDistance(
                            sortedScans[index - 1].location.lat,
                            sortedScans[index - 1].location.lon,
                            scan.location.lat,
                            scan.location.lon
                          ).toFixed(2)} km
                        </p>
                      )}
                    </div>
                  </div>
                </Popup>
              </CircleMarker>
            ))}
            {/* End Marker */}
            {sortedScans.length > 1 && (
              <CircleMarker
                center={[sortedScans[sortedScans.length - 1].location.lat, sortedScans[sortedScans.length - 1].location.lon]}
                radius={8}
                pathOptions={{ color: '#FF0000', fillColor: '#FF0000', fillOpacity: 1, weight: 2 }}
              >
                <Popup>
                  <div className="text-sm">
                    <p className="font-bold mb-1 text-red-600">🏁 End Point</p>
                    <p className="text-gray-600">
                      {format(sortedScans[sortedScans.length - 1].timestamp, 'MMM d, yyyy HH:mm:ss')}
                    </p>
                    <p className="text-gray-600">Device: {sortedScans[sortedScans.length - 1].deviceId}</p>
                    {sortedScans[sortedScans.length - 1].location.site && (
                      <p className="text-gray-600">Site: {sortedScans[sortedScans.length - 1].location.site}</p>
                    )}
                    {sortedScans[sortedScans.length - 1].location.address && (
                      <p className="text-gray-600">{sortedScans[sortedScans.length - 1].location.address}</p>
                    )}
                  </div>
                </Popup>
              </CircleMarker>
            )}
          </MapContainer>
        </div>
      </CardContent>
    </Card>
  );
}

'use client';

import { useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar/Sidebar';
import { StatsCard } from '@/components/dashboard/StatsCard/StatsCard';
import { QRGeneratorContent } from '@/components/dashboard/QRGenerator/QRGenerator';
import { AssetList } from '@/components/dashboard/AssetList/AssetList';
import { AssetMap } from '@/components/dashboard/AssetMap/AssetMap';
import { ScanHistory } from '@/components/dashboard/ScanHistory/ScanHistory';
import { TrustScore } from '@/components/dashboard/TrustScore/TrustScore';
import { useDashboardStats } from '@/lib/hooks/useDashboardStats';
import { Asset } from '@/types/asset';
import { Scan, BarChart3, AlertCircle, CheckCircle2, QrCode, ChevronDown, ChevronUp } from 'lucide-react';
import { ErrorBoundary } from '@/components/shared/ErrorBoundary/ErrorBoundary';
import { Button } from '@/components/ui/Button/Button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card/Card';

export default function PartnerDashboard() {
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [isQRGeneratorOpen, setIsQRGeneratorOpen] = useState(false);
  const { stats, loading: statsLoading } = useDashboardStats();

  return (
    <ErrorBoundary>
      <div className="flex min-h-screen bg-bg-dark">
      <Sidebar />
      <main className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-heading font-bold mb-2">Partner Dashboard</h1>
            <p className="text-text-muted">Monitor your assets, generate QR codes, and track performance</p>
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

          {/* QR Generator - Collapsible */}
          <div className="mb-8">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>QR Code Generator</CardTitle>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsQRGeneratorOpen(!isQRGeneratorOpen)}
                  >
                    {isQRGeneratorOpen ? (
                      <>
                        <ChevronUp className="mr-2" size={16} />
                        Hide
                      </>
                    ) : (
                      <>
                        <QrCode className="mr-2" size={16} />
                        Generate QR Code
                      </>
                    )}
                  </Button>
                </div>
              </CardHeader>
              {isQRGeneratorOpen && (
                <CardContent className="pt-0">
                  <QRGeneratorContent />
                </CardContent>
              )}
            </Card>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Asset List */}
            <div>
              <AssetList
                onAssetSelect={setSelectedAsset}
                selectedAssetId={selectedAsset?.id}
              />
            </div>

            {/* Trust Score Chart */}
            <div>
              <TrustScore />
            </div>
          </div>

          {/* Map and Scan History */}
          {selectedAsset && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <AssetMap asset={selectedAsset} />
              <ScanHistory asset={selectedAsset} />
            </div>
          )}

          {!selectedAsset && (
            <div className="text-center py-12 text-text-muted">
              Select an asset from the list above to view its journey map and scan history
            </div>
          )}
        </div>
      </main>
    </div>
    </ErrorBoundary>
  );
}

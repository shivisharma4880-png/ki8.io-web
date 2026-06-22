'use client';

import { useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar/Sidebar';
import { AssetList } from '@/components/dashboard/AssetList/AssetList';
import { AssetMap } from '@/components/dashboard/AssetMap/AssetMap';
import { ScanHistory } from '@/components/dashboard/ScanHistory/ScanHistory';
import { Asset } from '@/types/asset';
import { ErrorBoundary } from '@/components/shared/ErrorBoundary/ErrorBoundary';

export default function AssetsPage() {
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);

  return (
    <ErrorBoundary>
      <div className="flex min-h-screen bg-bg-dark">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-heading font-bold mb-2">Assets</h1>
              <p className="text-text-muted">Manage and track your assets</p>
            </div>

            {/* Asset List and Details Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Asset List - Narrow column when asset selected, full width otherwise */}
              <div className={selectedAsset ? 'lg:col-span-1' : 'lg:col-span-3'}>
                <AssetList
                  onAssetSelect={setSelectedAsset}
                  selectedAssetId={selectedAsset?.id}
                />
              </div>

              {/* Scan History and Geo-location Map - Right side when asset selected */}
              {selectedAsset && (
                <div className="lg:col-span-2 space-y-6">
                  {/* Scan History at Top */}
                  <ScanHistory asset={selectedAsset} />
                  
                  {/* Geo-location Map at Bottom */}
                  <AssetMap asset={selectedAsset} />
                </div>
              )}
            </div>

            {!selectedAsset && (
              <div className="text-center py-12 text-text-muted mt-6">
                Select an asset from the list above to view its scan history and geo-location map
              </div>
            )}
          </div>
        </main>
      </div>
    </ErrorBoundary>
  );
}

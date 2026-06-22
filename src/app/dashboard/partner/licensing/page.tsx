'use client';

import { useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar/Sidebar';
import { LicenseQRDisplay } from '@/components/license/LicenseQRDisplay';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card/Card';
import { Input } from '@/components/ui/Input/Input';
import { Button } from '@/components/ui/Button/Button';
import { ErrorBoundary } from '@/components/shared/ErrorBoundary/ErrorBoundary';
import { Key, Code, Info } from 'lucide-react';

export default function LicensingPage() {
  const [licenseKey, setLicenseKey] = useState('LIC-2026-ABC123XYZ');
  const [appId, setAppId] = useState('app-sample-001');
  const [appName, setAppName] = useState('Sample Licensed Application');
  const [showQR, setShowQR] = useState(false);

  const handleGenerateQR = () => {
    if (licenseKey && appId) {
      setShowQR(true);
    }
  };

  return (
    <ErrorBoundary>
      <div className="flex min-h-screen bg-bg-dark">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-heading font-bold mb-2">App Licensing</h1>
              <p className="text-text-muted">
                Generate QR codes for licensed applications. Users can scan to check credits and top up.
              </p>
            </div>

            {/* Configuration Form */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Key className="text-primary" size={24} />
                  License Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input
                  label="License Key"
                  placeholder="LIC-2026-ABC123XYZ"
                  value={licenseKey}
                  onChange={(e) => {
                    setLicenseKey(e.target.value);
                    setShowQR(false);
                  }}
                />
                <Input
                  label="App ID"
                  placeholder="app-sample-001"
                  value={appId}
                  onChange={(e) => {
                    setAppId(e.target.value);
                    setShowQR(false);
                  }}
                />
                <Input
                  label="App Name (Optional)"
                  placeholder="Sample Licensed Application"
                  value={appName}
                  onChange={(e) => {
                    setAppName(e.target.value);
                  }}
                />
                <Button
                  onClick={handleGenerateQR}
                  disabled={!licenseKey || !appId}
                  className="w-full"
                >
                  <Code className="mr-2" size={16} />
                  Generate License QR Code
                </Button>
              </CardContent>
            </Card>

            {/* QR Code Display */}
            {showQR && (
              <div className="mb-6">
                <LicenseQRDisplay
                  licenseKey={licenseKey}
                  appId={appId}
                  appName={appName}
                  onClose={() => setShowQR(false)}
                />
              </div>
            )}

            {/* Information Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info className="text-primary" size={24} />
                  How It Works
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center text-primary font-bold">
                      1
                    </div>
                    <div>
                      <h4 className="font-medium text-text-main mb-1">App Startup</h4>
                      <p className="text-sm text-text-muted">
                        When a licensed app starts, it displays a QR code using the LicenseQRDisplay component.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center text-primary font-bold">
                      2
                    </div>
                    <div>
                      <h4 className="font-medium text-text-main mb-1">User Scans QR Code</h4>
                      <p className="text-sm text-text-muted">
                        The user scans the QR code with their phone, which opens the license verification page.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center text-primary font-bold">
                      3
                    </div>
                    <div>
                      <h4 className="font-medium text-text-main mb-1">View Credits & Top Up</h4>
                      <p className="text-sm text-text-muted">
                        The user sees their current credit balance and can top up if needed.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center text-primary font-bold">
                      4
                    </div>
                    <div>
                      <h4 className="font-medium text-text-main mb-1">Auto-Close After Top-Up</h4>
                      <p className="text-sm text-text-muted">
                        After successful top-up, the verification page closes automatically and the app can be used.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                  <p className="text-sm text-blue-400">
                    <strong>Integration:</strong> Use the <code className="px-1.5 py-0.5 bg-bg-dark rounded text-xs">LicenseQRDisplay</code> component 
                    in your app&apos;s startup screen. The component handles QR code generation and displays it to users.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </ErrorBoundary>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card/Card';
import { Button } from '@/components/ui/Button/Button';
import { licenseAPI } from '@/lib/api/license';
import { LicenseQRData } from '@/types/license';
import { RefreshCw, Copy, Download } from 'lucide-react';
import clsx from 'clsx';

interface LicenseQRDisplayProps {
  licenseKey: string;
  appId: string;
  appName?: string;
  onClose?: () => void;
  className?: string;
}

/**
 * Component for apps to display on startup
 * Shows a QR code that users can scan to check credits and top up
 */
export function LicenseQRDisplay({ 
  licenseKey, 
  appId, 
  appName = 'Licensed Application',
  onClose,
  className 
}: LicenseQRDisplayProps) {
  const [qrData, setQrData] = useState<LicenseQRData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [qrUrl, setQrUrl] = useState<string>('');

  useEffect(() => {
    generateQR();
  }, [licenseKey, appId]);

  const generateQR = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const data = await licenseAPI.generateLicenseQR(licenseKey, appId);
      setQrData(data);
      
      // Create URL that will be scanned - points to license verification page
      const baseUrl = typeof window !== 'undefined' ? window.location.origin : 'https://ki8.io';
      const qrUrlString = `${baseUrl}/license/verify?key=${encodeURIComponent(data.licenseKey)}&app=${encodeURIComponent(data.appId)}&ts=${data.timestamp}&nonce=${data.nonce}`;
      setQrUrl(qrUrlString);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate license QR code');
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    generateQR();
  };

  const handleCopy = () => {
    if (qrUrl) {
      navigator.clipboard.writeText(qrUrl);
    }
  };

  const handleDownload = () => {
    if (!qrUrl) return;
    
    const canvas = document.querySelector('canvas');
    if (!canvas) return;
    
    canvas.toBlob((blob) => {
      if (blob) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `license-qr-${licenseKey.substring(0, 8)}.png`;
        a.click();
        URL.revokeObjectURL(url);
      }
    });
  };

  return (
    <Card className={clsx('max-w-md mx-auto', className)}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>License Verification</CardTitle>
            <p className="text-sm text-text-muted mt-1">{appName}</p>
          </div>
          {onClose && (
            <Button variant="ghost" size="sm" onClick={onClose}>
              ×
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {loading && (
          <div className="flex flex-col items-center justify-center py-8">
            <RefreshCw className="animate-spin text-primary mb-4" size={32} />
            <p className="text-text-muted">Generating QR code...</p>
          </div>
        )}

        {error && (
          <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
            <p className="text-red-400 text-sm">{error}</p>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleRefresh}
              className="mt-2"
            >
              <RefreshCw size={14} className="mr-2" />
              Retry
            </Button>
          </div>
        )}

        {qrData && !loading && !error && (
          <>
            <div className="flex flex-col items-center space-y-4">
              <div className="bg-white p-6 rounded-lg border-2 border-primary/20">
                <QRCodeSVG value={qrUrl} size={256} level="M" />
              </div>
              
              <div className="text-center">
                <p className="text-sm font-medium text-text-main mb-2">
                  Scan this QR code to check credits and top up
                </p>
                <p className="text-xs text-text-muted">
                  License: {licenseKey.substring(0, 8)}...
                </p>
              </div>

              <div className="flex gap-2 w-full">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleRefresh}
                  className="flex-1"
                >
                  <RefreshCw size={14} className="mr-2" />
                  Refresh
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCopy}
                  className="flex-1"
                >
                  <Copy size={14} className="mr-2" />
                  Copy URL
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleDownload}
                  className="flex-1"
                >
                  <Download size={14} className="mr-2" />
                  Download
                </Button>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}

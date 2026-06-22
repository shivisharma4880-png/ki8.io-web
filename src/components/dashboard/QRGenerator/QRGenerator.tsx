'use client';

import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Download, Copy } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card/Card';
import { Input } from '@/components/ui/Input/Input';
import { Button } from '@/components/ui/Button/Button';
import { useQRGenerator } from '@/lib/hooks/useQRGenerator';

// Content component that can be used without Card wrapper
export function QRGeneratorContent() {
  const [assetId, setAssetId] = useState('');
  const [payload, setPayload] = useState('');
  const [qrValue, setQrValue] = useState('');
  const { generateQR, loading } = useQRGenerator();

  const generateDummyCode = () => {
    const timestamp = Date.now();
    const randomId = Math.random().toString(36).substring(2, 8).toUpperCase();
    const dummyValue = `https://ki8.io/ASSET-${randomId}-${timestamp}`;
    setAssetId(`ASSET-${randomId}`);
    setPayload('');
    setQrValue(dummyValue);
    
    generateQR({
      assetId: `ASSET-${randomId}`,
      payload: dummyValue,
    }).catch(console.error);
  };

  const handleGenerate = async () => {
    const value = assetId || payload || `asset-${Date.now()}`;
    setQrValue(value);
    
    try {
      await generateQR({
        assetId: assetId || undefined,
        payload: payload || assetId || undefined,
      });
    } catch (error) {
      console.error('Failed to generate QR code:', error);
    }
  };

  const handleDownload = (format: 'png' | 'svg') => {
    if (!qrValue) return;
    
    const canvas = document.querySelector('canvas');
    if (!canvas) return;
    
    if (format === 'png') {
      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `qrcode-${assetId || 'asset'}.png`;
          a.click();
          URL.revokeObjectURL(url);
        }
      });
    }
  };

  const handleCopy = () => {
    if (!qrValue) return;
    navigator.clipboard.writeText(qrValue);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Input Form */}
      <div className="space-y-4">
        <div className="flex gap-2">
          <Input
            label="Asset ID"
            placeholder="Enter asset ID (e.g., ASSET-001)"
            value={assetId}
            onChange={(e) => {
              setAssetId(e.target.value);
              setQrValue('');
            }}
            className="flex-1"
          />
        </div>
        <Input
          label="Custom Payload (Optional)"
          placeholder="Enter custom payload or leave empty to use Asset ID"
          value={payload}
          onChange={(e) => {
            setPayload(e.target.value);
            setQrValue('');
          }}
        />
        <div className="flex gap-2">
          <Button
            onClick={generateDummyCode}
            variant="outline"
            className="flex-1"
          >
            Generate Dummy Code
          </Button>
          <Button
            onClick={handleGenerate}
            disabled={loading || (!assetId && !payload)}
            className="flex-1"
          >
            {loading ? 'Generating...' : 'Generate QR Code'}
          </Button>
        </div>
      </div>

      {/* QR Code Preview */}
      <div className="flex flex-col items-center justify-center space-y-4">
        {qrValue ? (
          <>
            <div className="bg-white p-4 rounded-lg">
              <QRCodeSVG value={qrValue} size={200} />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => handleDownload('png')}>
                <Download size={16} className="mr-2" />
                Download PNG
              </Button>
              <Button variant="outline" size="sm" onClick={handleCopy}>
                <Copy size={16} className="mr-2" />
                Copy Value
              </Button>
            </div>
            <p className="text-xs text-text-muted text-center max-w-xs break-all">
              {qrValue}
            </p>
          </>
        ) : (
          <div className="bg-bg-dark border border-border rounded-lg p-8 text-center">
            <p className="text-text-muted">QR code will appear here</p>
          </div>
        )}
      </div>
    </div>
  );
}

// Full component with Card wrapper (for standalone use)
export function QRGenerator() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Generate QR Code</CardTitle>
      </CardHeader>
      <CardContent>
        <QRGeneratorContent />
      </CardContent>
    </Card>
  );
}

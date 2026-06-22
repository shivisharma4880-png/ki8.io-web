'use client';

import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Card, CardContent } from '@/components/ui/Card/Card';
import { Button } from '@/components/ui/Button/Button';
import { QrCode } from 'lucide-react';

export function InteractiveDemo() {
  const [demoValue, setDemoValue] = useState('');

  const generateQRCode = () => {
    const timestamp = Date.now();
    const randomId = Math.random().toString(36).substring(2, 8).toUpperCase();
    const newValue = `https://ki8.io/ASSET-${randomId}-${timestamp}`;
    setDemoValue(newValue);
  };

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-heading font-bold mb-4">Try It Now</h2>
          <p className="text-xl text-text-muted max-w-2xl mx-auto">
            Generate a QR code instantly and see how easy it is to create trackable assets
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card variant="elevated">
            <CardContent>
              <div className="flex flex-col items-center justify-center space-y-6">
                {/* Generate Button */}
                <Button
                  onClick={generateQRCode}
                  size="lg"
                  className="group"
                  variant="primary"
                >
                  <QrCode className="mr-2 group-hover:scale-110 transition-transform" size={20} />
                  Generate QR Code
                </Button>

                {/* QR Preview */}
                {demoValue ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                    {/* QR Code */}
                    <div className="flex flex-col items-center">
                      <div className="bg-white p-6 rounded-lg shadow-glow">
                        <QRCodeSVG value={demoValue} size={200} />
                      </div>
                      <p className="text-xs text-primary mt-2 font-medium">
                        ✓ QR Code Generated!
                      </p>
                    </div>

                    {/* Demo Code */}
                    <div className="flex flex-col justify-center">
                      <div className="bg-bg-dark border border-border rounded-lg p-4">
                        <p className="text-sm text-text-muted mb-2 font-medium">Demo Code:</p>
                        <div className="bg-bg-card border border-border rounded p-3">
                          <code className="text-xs text-primary break-all font-mono">
                            {demoValue}
                          </code>
                        </div>
                        <p className="text-xs text-text-muted mt-3">
                          This unique asset code is embedded in the QR code. Scan it to track the asset&apos;s location and history.
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-bg-dark border border-border p-8 rounded-lg text-center">
                    <QrCode className="mx-auto mb-4 text-text-muted" size={64} />
                    <p className="text-text-muted">
                      Click the button above to generate a QR code
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

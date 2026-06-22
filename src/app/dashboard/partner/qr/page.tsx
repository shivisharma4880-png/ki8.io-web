'use client';

import { Sidebar } from '@/components/layout/Sidebar/Sidebar';
import { QRGenerator } from '@/components/dashboard/QRGenerator/QRGenerator';
import { ErrorBoundary } from '@/components/shared/ErrorBoundary/ErrorBoundary';
import { Button } from '@/components/ui/Button/Button';
import { Sparkles } from 'lucide-react';

export default function QRGeneratorPage() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-screen bg-bg-dark">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-heading font-bold mb-2">QR Code Generator</h1>
              <p className="text-text-muted">Generate QR codes for your assets</p>
            </div>
            <QRGenerator />
          </div>
        </main>
      </div>
    </ErrorBoundary>
  );
}

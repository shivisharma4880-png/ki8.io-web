'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card/Card';
import { Button } from '@/components/ui/Button/Button';
import { Badge } from '@/components/ui/Badge/Badge';
import { CreditTopUp } from '@/components/license/CreditTopUp';
import { licenseAPI } from '@/lib/api/license';
import { LicenseInfo, LicenseQRData } from '@/types/license';
import { 
  Coins, 
  CheckCircle2, 
  XCircle, 
  Loader2, 
  AlertTriangle,
  RefreshCw,
  ArrowLeft
} from 'lucide-react';
import clsx from 'clsx';

function LicenseVerifyContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const [loading, setLoading] = useState(true);
  const [license, setLicense] = useState<LicenseInfo | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showTopUp, setShowTopUp] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const licenseKey = searchParams.get('key');
  const appId = searchParams.get('app');
  const timestamp = searchParams.get('ts');
  const nonce = searchParams.get('nonce');

  useEffect(() => {
    if (licenseKey && appId && timestamp && nonce) {
      verifyLicense();
    } else {
      setError('Invalid license QR code. Missing required parameters.');
      setLoading(false);
    }
  }, [licenseKey, appId, timestamp, nonce]);

  const verifyLicense = async () => {
    if (!licenseKey || !appId || !timestamp || !nonce) return;

    try {
      setLoading(true);
      setError(null);

      const qrData: LicenseQRData = {
        licenseKey,
        appId,
        timestamp: parseInt(timestamp),
        nonce,
      };

      const response = await licenseAPI.verifyLicense(qrData);

      if (response.valid && response.license) {
        setLicense(response.license);
      } else {
        setError(response.message || 'Invalid or expired license');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to verify license');
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await verifyLicense();
    setRefreshing(false);
  };

  const handleTopUpSuccess = (newBalance: number) => {
    if (license) {
      setLicense({
        ...license,
        credits: newBalance,
      });
    }
    setShowTopUp(false);
  };

  const getStatusBadge = (status: LicenseInfo['status']) => {
    const variants = {
      active: { label: 'Active', className: 'bg-green-500/20 text-green-400 border-green-500/30' },
      expired: { label: 'Expired', className: 'bg-red-500/20 text-red-400 border-red-500/30' },
      suspended: { label: 'Suspended', className: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' },
    };
    const variant = variants[status];
    return <Badge className={variant.className}>{variant.label}</Badge>;
  };

  return (
    <div className="min-h-screen bg-bg-dark flex items-center justify-center p-4">
      <div className="max-w-2xl w-full space-y-6">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-heading font-bold mb-2">License Verification</h1>
          <p className="text-text-muted">Check your credits and manage your license</p>
        </div>

        {/* Loading State */}
        {loading && (
          <Card>
            <CardContent className="py-12">
              <div className="flex flex-col items-center justify-center">
                <Loader2 className="animate-spin text-primary mb-4" size={32} />
                <p className="text-text-muted">Verifying license...</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Error State */}
        {error && !loading && (
          <Card>
            <CardContent className="py-8">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center">
                  <XCircle className="text-red-400" size={32} />
                </div>
                <div>
                  <h3 className="text-xl font-heading font-bold text-text-main mb-2">
                    Verification Failed
                  </h3>
                  <p className="text-text-muted mb-4">{error}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={handleRefresh} disabled={refreshing}>
                    <RefreshCw className={clsx('mr-2', { 'animate-spin': refreshing })} size={16} />
                    Retry
                  </Button>
                  <Button variant="outline" onClick={() => router.push('/')}>
                    <ArrowLeft className="mr-2" size={16} />
                    Go Home
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* License Info */}
        {license && !loading && !error && !showTopUp && (
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="mb-2">{license.appName}</CardTitle>
                  <p className="text-sm text-text-muted">License Key: {license.licenseKey.substring(0, 16)}...</p>
                </div>
                {getStatusBadge(license.status)}
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Credits Display */}
              <div className="bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Coins className="text-primary" size={24} />
                    <span className="text-sm font-medium text-text-muted">Available Credits</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleRefresh}
                    disabled={refreshing}
                  >
                    <RefreshCw className={clsx('mr-1', { 'animate-spin': refreshing })} size={14} />
                    Refresh
                  </Button>
                </div>
                <div className="text-center">
                  <p className="text-5xl font-bold text-primary mb-2">{license.credits}</p>
                  <p className="text-sm text-text-muted">credits remaining</p>
                </div>
              </div>

              {/* Low Credits Warning */}
              {license.credits < 10 && (
                <div className="flex items-start gap-3 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                  <AlertTriangle className="text-yellow-400 flex-shrink-0 mt-0.5" size={20} />
                  <div>
                    <p className="text-sm font-medium text-yellow-400 mb-1">Low Credits Warning</p>
                    <p className="text-sm text-text-muted">
                      You&apos;re running low on credits. Top up now to continue using the application.
                    </p>
                  </div>
                </div>
              )}

              {/* License Details */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                <div>
                  <p className="text-xs text-text-muted mb-1">App ID</p>
                  <p className="text-sm font-medium text-text-main">{license.appId}</p>
                </div>
                <div>
                  <p className="text-xs text-text-muted mb-1">Status</p>
                  <div>{getStatusBadge(license.status)}</div>
                </div>
                {license.expiresAt && (
                  <div>
                    <p className="text-xs text-text-muted mb-1">Expires</p>
                    <p className="text-sm font-medium text-text-main">
                      {new Date(license.expiresAt).toLocaleDateString()}
                    </p>
                  </div>
                )}
                <div>
                  <p className="text-xs text-text-muted mb-1">Created</p>
                  <p className="text-sm font-medium text-text-main">
                    {new Date(license.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t border-border">
                <Button
                  variant="outline"
                  onClick={() => router.push('/')}
                  className="flex-1"
                >
                  <ArrowLeft className="mr-2" size={16} />
                  Go Home
                </Button>
                <Button
                  onClick={() => setShowTopUp(true)}
                  className="flex-1"
                >
                  <Coins className="mr-2" size={16} />
                  Top Up Credits
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Top Up Form */}
        {showTopUp && license && (
          <CreditTopUp
            licenseKey={license.licenseKey}
            currentBalance={license.credits}
            onTopUpSuccess={handleTopUpSuccess}
            onClose={() => setShowTopUp(false)}
          />
        )}
      </div>
    </div>
  );
}

export default function LicenseVerifyPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-bg-dark flex items-center justify-center p-4">
        <Card>
          <CardContent className="py-12">
            <div className="flex flex-col items-center justify-center">
              <Loader2 className="animate-spin text-primary mb-4" size={32} />
              <p className="text-text-muted">Loading...</p>
            </div>
          </CardContent>
        </Card>
      </div>
    }>
      <LicenseVerifyContent />
    </Suspense>
  );
}

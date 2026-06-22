'use client';

import { useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar/Sidebar';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card/Card';
import { Button } from '@/components/ui/Button/Button';
import { Badge } from '@/components/ui/Badge/Badge';
import { 
  Code, 
  GitBranch, 
  Plug, 
  AlertTriangle, 
  Wrench, 
  CheckCircle2, 
  Clock, 
  XCircle,
  ExternalLink,
  RefreshCw
} from 'lucide-react';
import { ErrorBoundary } from '@/components/shared/ErrorBoundary/ErrorBoundary';
import clsx from 'clsx';

type TabType = 'api-changes' | 'integrations' | 'anomalies' | 'fixes';

interface ApiChange {
  id: string;
  version: string;
  type: 'breaking' | 'feature' | 'deprecation' | 'fix';
  title: string;
  description: string;
  date: string;
  status: 'active' | 'deprecated' | 'planned';
  endpoints: string[];
}

interface Integration {
  id: string;
  name: string;
  type: 'webhook' | 'api' | 'sdk';
  status: 'active' | 'error' | 'pending';
  lastSync: string;
  health: 'healthy' | 'degraded' | 'down';
  requests: number;
  errors: number;
}

interface Anomaly {
  id: string;
  type: 'error' | 'performance' | 'security' | 'data';
  severity: 'critical' | 'high' | 'medium' | 'low';
  title: string;
  description: string;
  detectedAt: string;
  status: 'open' | 'investigating' | 'resolved';
  affectedEndpoints: string[];
}

interface Fix {
  id: string;
  title: string;
  description: string;
  type: 'hotfix' | 'patch' | 'update';
  status: 'deployed' | 'testing' | 'pending';
  deployedAt: string;
  version: string;
  relatedAnomaly?: string;
}

const mockApiChanges: ApiChange[] = [
  {
    id: '1',
    version: 'v2.1.0',
    type: 'feature',
    title: 'Enhanced QR Code Generation with Custom Error Correction',
    description: 'Added support for custom error correction levels (L, M, Q, H) in QR code generation API.',
    date: '2026-03-01',
    status: 'active',
    endpoints: ['POST /v1/code/generate']
  },
  {
    id: '2',
    version: 'v2.0.0',
    type: 'breaking',
    title: 'API Version 2.0 - Authentication Changes',
    description: 'Migrated to Bearer token authentication. API keys now required in Authorization header.',
    date: '2026-02-15',
    status: 'active',
    endpoints: ['All endpoints']
  },
  {
    id: '3',
    version: 'v1.9.0',
    type: 'deprecation',
    title: 'Deprecation Notice: Legacy Scan Endpoint',
    description: 'The /v1/scan endpoint will be removed in v3.0. Please migrate to /v1/code/decode.',
    date: '2026-02-10',
    status: 'deprecated',
    endpoints: ['POST /v1/scan']
  },
  {
    id: '4',
    version: 'v2.2.0',
    type: 'feature',
    title: 'Webhook Retry Mechanism',
    description: 'Added automatic retry logic for failed webhook deliveries with exponential backoff.',
    date: '2026-03-05',
    status: 'planned',
    endpoints: ['Webhook delivery system']
  }
];

const mockIntegrations: Integration[] = [
  {
    id: '1',
    name: 'Production Webhook',
    type: 'webhook',
    status: 'active',
    lastSync: '2026-03-05T10:30:00Z',
    health: 'healthy',
    requests: 12450,
    errors: 2
  },
  {
    id: '2',
    name: 'Staging API Integration',
    type: 'api',
    status: 'active',
    lastSync: '2026-03-05T10:29:45Z',
    health: 'healthy',
    requests: 8920,
    errors: 0
  },
  {
    id: '3',
    name: 'Mobile SDK Integration',
    type: 'sdk',
    status: 'error',
    lastSync: '2026-03-05T09:15:00Z',
    health: 'degraded',
    requests: 3450,
    errors: 15
  },
  {
    id: '4',
    name: 'Analytics Webhook',
    type: 'webhook',
    status: 'pending',
    lastSync: '2026-03-04T18:00:00Z',
    health: 'down',
    requests: 0,
    errors: 0
  }
];

const mockAnomalies: Anomaly[] = [
  {
    id: '1',
    type: 'performance',
    severity: 'high',
    title: 'Increased Latency on Code Generation Endpoint',
    description: 'Average response time increased from 45ms to 180ms over the past 2 hours. Investigating potential database connection pool exhaustion.',
    detectedAt: '2026-03-05T09:30:00Z',
    status: 'investigating',
    affectedEndpoints: ['POST /v1/code/generate']
  },
  {
    id: '2',
    type: 'error',
    severity: 'critical',
    title: 'Authentication Failures Spike',
    description: 'Detected 150 authentication failures in the last hour. Possible API key rotation issue or invalid credentials.',
    detectedAt: '2026-03-05T10:00:00Z',
    status: 'open',
    affectedEndpoints: ['All authenticated endpoints']
  },
  {
    id: '3',
    type: 'data',
    severity: 'medium',
    title: 'Unusual QR Code Generation Pattern',
    description: 'Detected batch of 500+ QR codes generated from single IP in 5 minutes. Possible abuse or legitimate bulk operation.',
    detectedAt: '2026-03-05T08:15:00Z',
    status: 'resolved',
    affectedEndpoints: ['POST /v1/code/generate']
  },
  {
    id: '4',
    type: 'security',
    severity: 'high',
    title: 'Suspicious API Request Pattern',
    description: 'Multiple failed verification attempts from new IP range. Rate limiting activated.',
    detectedAt: '2026-03-05T07:45:00Z',
    status: 'resolved',
    affectedEndpoints: ['POST /v1/code/verify']
  }
];

const mockFixes: Fix[] = [
  {
    id: '1',
    title: 'Fixed Database Connection Pool Exhaustion',
    description: 'Increased connection pool size and added connection retry logic to prevent timeouts during peak load.',
    type: 'hotfix',
    status: 'deployed',
    deployedAt: '2026-03-05T10:15:00Z',
    version: 'v2.1.1',
    relatedAnomaly: '1'
  },
  {
    id: '2',
    title: 'Resolved Authentication Token Caching Issue',
    description: 'Fixed bug where expired tokens were not properly invalidated, causing authentication failures.',
    type: 'patch',
    status: 'deployed',
    deployedAt: '2026-03-05T09:00:00Z',
    version: 'v2.1.0',
    relatedAnomaly: '2'
  },
  {
    id: '3',
    title: 'Enhanced Rate Limiting for Bulk Operations',
    description: 'Improved rate limiting algorithm to better handle legitimate bulk operations while preventing abuse.',
    type: 'update',
    status: 'testing',
    deployedAt: '',
    version: 'v2.2.0-beta',
    relatedAnomaly: '3'
  },
  {
    id: '4',
    title: 'Security: Enhanced IP-based Rate Limiting',
    description: 'Implemented stricter rate limiting for suspicious IP patterns and added automatic blocking.',
    type: 'hotfix',
    status: 'deployed',
    deployedAt: '2026-03-05T08:00:00Z',
    version: 'v2.1.0',
    relatedAnomaly: '4'
  }
];

export default function DeveloperModePage() {
  const [activeTab, setActiveTab] = useState<TabType>('api-changes');

  const tabs = [
    { id: 'api-changes' as TabType, label: 'API Changes', icon: GitBranch },
    { id: 'integrations' as TabType, label: 'Integrations', icon: Plug },
    { id: 'anomalies' as TabType, label: 'Anomalies', icon: AlertTriangle },
    { id: 'fixes' as TabType, label: 'Fixes', icon: Wrench },
  ];

  const getChangeTypeBadge = (type: ApiChange['type']) => {
    const variants = {
      breaking: { label: 'Breaking', className: 'bg-red-500/20 text-red-400 border-red-500/30' },
      feature: { label: 'Feature', className: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
      deprecation: { label: 'Deprecated', className: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' },
      fix: { label: 'Fix', className: 'bg-green-500/20 text-green-400 border-green-500/30' },
    };
    const variant = variants[type];
    return <Badge className={variant.className}>{variant.label}</Badge>;
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { label: string; className: string }> = {
      active: { label: 'Active', className: 'bg-green-500/20 text-green-400 border-green-500/30' },
      deprecated: { label: 'Deprecated', className: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' },
      planned: { label: 'Planned', className: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
      healthy: { label: 'Healthy', className: 'bg-green-500/20 text-green-400 border-green-500/30' },
      degraded: { label: 'Degraded', className: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' },
      down: { label: 'Down', className: 'bg-red-500/20 text-red-400 border-red-500/30' },
      error: { label: 'Error', className: 'bg-red-500/20 text-red-400 border-red-500/30' },
      pending: { label: 'Pending', className: 'bg-gray-500/20 text-gray-400 border-gray-500/30' },
      open: { label: 'Open', className: 'bg-red-500/20 text-red-400 border-red-500/30' },
      investigating: { label: 'Investigating', className: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' },
      resolved: { label: 'Resolved', className: 'bg-green-500/20 text-green-400 border-green-500/30' },
      deployed: { label: 'Deployed', className: 'bg-green-500/20 text-green-400 border-green-500/30' },
      testing: { label: 'Testing', className: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
    };
    const variant = variants[status] || { label: status, className: 'bg-gray-500/20 text-gray-400 border-gray-500/30' };
    return <Badge className={variant.className}>{variant.label}</Badge>;
  };

  const getSeverityBadge = (severity: Anomaly['severity']) => {
    const variants = {
      critical: { label: 'Critical', className: 'bg-red-500/20 text-red-400 border-red-500/30' },
      high: { label: 'High', className: 'bg-orange-500/20 text-orange-400 border-orange-500/30' },
      medium: { label: 'Medium', className: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' },
      low: { label: 'Low', className: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
    };
    const variant = variants[severity];
    return <Badge className={variant.className}>{variant.label}</Badge>;
  };

  return (
    <ErrorBoundary>
      <div className="flex min-h-screen bg-bg-dark">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-heading font-bold mb-2">Developer mode</h1>
              <p className="text-text-muted">Monitor API changes, integrations, anomalies, and fixes</p>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-6 border-b border-border">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={clsx(
                      'flex items-center gap-2 px-4 py-3 border-b-2 transition-colors',
                      {
                        'border-primary text-primary': isActive,
                        'border-transparent text-text-muted hover:text-text-main': !isActive,
                      }
                    )}
                  >
                    <Icon size={18} />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Content */}
            <div className="mt-6">
              {/* API Changes Tab */}
              {activeTab === 'api-changes' && (
                <div className="space-y-4">
                  {mockApiChanges.map((change) => (
                    <Card key={change.id}>
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <CardTitle className="mb-0">{change.title}</CardTitle>
                              {getChangeTypeBadge(change.type)}
                              {getStatusBadge(change.status)}
                            </div>
                            <div className="flex items-center gap-4 text-sm text-text-muted mb-2">
                              <span className="flex items-center gap-1">
                                <Code size={14} />
                                {change.version}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock size={14} />
                                {new Date(change.date).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-text-muted mb-4">{change.description}</p>
                        <div>
                          <p className="text-sm font-medium text-text-main mb-2">Affected Endpoints:</p>
                          <div className="flex flex-wrap gap-2">
                            {change.endpoints.map((endpoint, idx) => (
                              <code
                                key={idx}
                                className="px-2 py-1 bg-bg-dark rounded text-sm text-primary border border-primary/30"
                              >
                                {endpoint}
                              </code>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}

              {/* Integrations Tab */}
              {activeTab === 'integrations' && (
                <div className="space-y-4">
                  {mockIntegrations.map((integration) => (
                    <Card key={integration.id}>
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <CardTitle className="mb-0">{integration.name}</CardTitle>
                              <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                                {integration.type.toUpperCase()}
                              </Badge>
                              {getStatusBadge(integration.status)}
                              {getStatusBadge(integration.health)}
                            </div>
                            <div className="flex items-center gap-4 text-sm text-text-muted">
                              <span className="flex items-center gap-1">
                                <Clock size={14} />
                                Last sync: {new Date(integration.lastSync).toLocaleString()}
                              </span>
                            </div>
                          </div>
                          <Button variant="outline" size="sm">
                            <RefreshCw size={14} className="mr-2" />
                            Refresh
                          </Button>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-text-muted mb-1">Total Requests</p>
                            <p className="text-2xl font-bold text-text-main">{integration.requests.toLocaleString()}</p>
                          </div>
                          <div>
                            <p className="text-sm text-text-muted mb-1">Errors</p>
                            <p className={clsx(
                              'text-2xl font-bold',
                              integration.errors > 0 ? 'text-red-400' : 'text-green-400'
                            )}>
                              {integration.errors}
                            </p>
                          </div>
                        </div>
                        {integration.errors > 0 && (
                          <div className="mt-4 p-3 bg-red-500/10 border border-red-500/30 rounded">
                            <p className="text-sm text-red-400">
                              {integration.errors} error(s) detected. Check logs for details.
                            </p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}

              {/* Anomalies Tab */}
              {activeTab === 'anomalies' && (
                <div className="space-y-4">
                  {mockAnomalies.map((anomaly) => (
                    <Card key={anomaly.id}>
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2 flex-wrap">
                              <CardTitle className="mb-0">{anomaly.title}</CardTitle>
                              {getSeverityBadge(anomaly.severity)}
                              {getStatusBadge(anomaly.status)}
                              <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                                {anomaly.type}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-text-muted">
                              <span className="flex items-center gap-1">
                                <Clock size={14} />
                                Detected: {new Date(anomaly.detectedAt).toLocaleString()}
                              </span>
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-text-muted mb-4">{anomaly.description}</p>
                        <div>
                          <p className="text-sm font-medium text-text-main mb-2">Affected Endpoints:</p>
                          <div className="flex flex-wrap gap-2">
                            {anomaly.affectedEndpoints.map((endpoint, idx) => (
                              <code
                                key={idx}
                                className="px-2 py-1 bg-bg-dark rounded text-sm text-primary border border-primary/30"
                              >
                                {endpoint}
                              </code>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}

              {/* Fixes Tab */}
              {activeTab === 'fixes' && (
                <div className="space-y-4">
                  {mockFixes.map((fix) => (
                    <Card key={fix.id}>
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2 flex-wrap">
                              <CardTitle className="mb-0">{fix.title}</CardTitle>
                              <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                                {fix.type}
                              </Badge>
                              {getStatusBadge(fix.status)}
                              <Badge className="bg-gray-500/20 text-gray-400 border-gray-500/30">
                                {fix.version}
                              </Badge>
                            </div>
                            {fix.deployedAt && (
                              <div className="flex items-center gap-4 text-sm text-text-muted">
                                <span className="flex items-center gap-1">
                                  <CheckCircle2 size={14} />
                                  Deployed: {new Date(fix.deployedAt).toLocaleString()}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-text-muted mb-4">{fix.description}</p>
                        {fix.relatedAnomaly && (
                          <div className="mt-4 p-3 bg-blue-500/10 border border-blue-500/30 rounded">
                            <p className="text-sm text-blue-400">
                              Related to anomaly #{fix.relatedAnomaly}
                            </p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </ErrorBoundary>
  );
}

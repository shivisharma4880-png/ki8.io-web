// API endpoint constants
export const API_ENDPOINTS = {
  // Assets
  ASSETS: '/assets',
  ASSET_BY_ID: (id: string) => `/assets/${id}`,
  
  // Scans
  SCANS: '/scans',
  SCANS_BY_ASSET: (assetId: string) => `/scans/asset/${assetId}`,
  
  // QR Codes
  QR_GENERATE: '/qr/generate',
  
  // Dashboard Stats
  DASHBOARD_STATS: '/dashboard/stats',
} as const;

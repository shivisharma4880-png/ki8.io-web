export interface DashboardStats {
  totalScans: number;
  trustScore: number;
  failedApiRequests: number;
  successRate: number;
}

export interface QRGenerationRequest {
  assetId?: string;
  payload?: string | Record<string, any>;
  format?: 'png' | 'svg';
  size?: number;
}

export interface QRGenerationResponse {
  qrCode: string; // Base64 encoded image
  format: 'png' | 'svg';
  assetId?: string;
}

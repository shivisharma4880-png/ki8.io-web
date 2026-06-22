export interface Asset {
  id: string;
  name: string;
  status: 'active' | 'inactive';
  createdAt: Date;
  qrCode?: string;
  metadata?: Record<string, any>;
}

export interface CreateAssetRequest {
  name: string;
  metadata?: Record<string, any>;
}

export interface AssetFilters {
  status?: 'active' | 'inactive';
  search?: string;
}

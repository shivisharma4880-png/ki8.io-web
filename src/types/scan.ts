export interface Scan {
  id: string;
  assetId: string;
  timestamp: Date;
  deviceId: string;
  deviceName?: string;
  location: {
    lat: number;
    lon: number;
    country?: string;
    site?: string;
    address?: string;
  };
  success: boolean;
  trustScore?: number;
}

export interface ScanHistory {
  assetId: string;
  scans: Scan[];
  totalScans: number;
}

export interface ScanFilters {
  assetId?: string;
  startDate?: Date;
  endDate?: Date;
  deviceId?: string;
}

import { Scan, ScanFilters } from '@/types/scan';
import { Asset } from '@/types/asset';

// Mock scan data generator
function generateMockScans(assetIds: string[]): Scan[] {
  const scans: Scan[] = [];
  const locations = [
    { lat: 51.5074, lon: -0.1278, country: 'GB', site: 'London Warehouse', address: 'London, UK' },
    { lat: 40.7128, lon: -74.0060, country: 'US', site: 'New York Facility', address: 'New York, USA' },
    { lat: 52.5200, lon: 13.4050, country: 'DE', site: 'Berlin Hub', address: 'Berlin, Germany' },
    { lat: 48.8566, lon: 2.3522, country: 'FR', site: 'Paris Distribution', address: 'Paris, France' },
    { lat: 35.6762, lon: 139.6503, country: 'JP', site: 'Tokyo Center', address: 'Tokyo, Japan' },
  ];
  
  const devices = ['Scanner-001', 'Scanner-002', 'Mobile-001', 'Tablet-003'];
  
  assetIds.forEach((assetId) => {
    // Generate 3-8 scans per asset
    const scanCount = Math.floor(Math.random() * 6) + 3;
    const assetLocations = [...locations].sort(() => Math.random() - 0.5).slice(0, scanCount);
    
    assetLocations.forEach((location, index) => {
      const timestamp = new Date(Date.now() - (scanCount - index) * 24 * 60 * 60 * 1000);
      const success = Math.random() > 0.1; // 90% success rate
      
      const deviceId = devices[Math.floor(Math.random() * devices.length)];
      scans.push({
        id: `scan-${assetId}-${index}`,
        assetId,
        timestamp,
        deviceId,
        deviceName: deviceId, // Use same device ID as name for consistency
        location: {
          lat: location.lat + (Math.random() - 0.5) * 0.01,
          lon: location.lon + (Math.random() - 0.5) * 0.01,
          country: location.country,
          site: location.site,
          address: location.address,
        },
        success,
        trustScore: success ? Math.random() * 0.15 + 0.85 : Math.random() * 0.5, // Higher trust scores (85-100%)
      });
    });
  });
  
  return scans.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
}

// Mock scans storage
let mockScans: Scan[] = [];

// Initialize with scans for some assets
const initialAssetIds = Array.from({ length: 10 }, (_, i) => `asset-${i + 1}`);
mockScans = generateMockScans(initialAssetIds);

export const scanAPI = {
  // List all scans with optional filters
  list: async (filters?: ScanFilters): Promise<Scan[]> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    let filtered = [...mockScans];
    
    if (filters?.assetId) {
      filtered = filtered.filter(scan => scan.assetId === filters.assetId);
    }
    
    if (filters?.deviceId) {
      filtered = filtered.filter(scan => scan.deviceId === filters.deviceId);
    }
    
    if (filters?.startDate) {
      filtered = filtered.filter(scan => scan.timestamp >= filters.startDate!);
    }
    
    if (filters?.endDate) {
      filtered = filtered.filter(scan => scan.timestamp <= filters.endDate!);
    }
    
    return filtered.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  },

  // Get scans for a specific asset
  getByAssetId: async (assetId: string): Promise<Scan[]> => {
    await new Promise(resolve => setTimeout(resolve, 200));
    return mockScans.filter(scan => scan.assetId === assetId);
  },

  // Get scan by ID
  getById: async (id: string): Promise<Scan> => {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const scan = mockScans.find(s => s.id === id);
    if (!scan) {
      throw new Error(`Scan with id ${id} not found`);
    }
    
    return scan;
  },

  // Create a new scan (simulate scan event)
  create: async (scan: Omit<Scan, 'id'>): Promise<Scan> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const newScan: Scan = {
      ...scan,
      id: `scan-${Date.now()}`,
    };
    
    mockScans.push(newScan);
    return newScan;
  },
};

// Future: Replace with real API calls
// export const scanAPI = {
//   list: (filters?: ScanFilters) => apiClient.get<Scan[]>(API_ENDPOINTS.SCANS),
//   getByAssetId: (assetId: string) => apiClient.get<Scan[]>(API_ENDPOINTS.SCANS_BY_ASSET(assetId)),
//   getById: (id: string) => apiClient.get<Scan>(`${API_ENDPOINTS.SCANS}/${id}`),
//   create: (scan: Omit<Scan, 'id'>) => apiClient.post<Scan>(API_ENDPOINTS.SCANS, scan),
// };

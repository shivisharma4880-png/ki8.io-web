import { Asset, CreateAssetRequest, AssetFilters } from '@/types/asset';
import { ApiResponse, PaginatedResponse } from '@/types/api';

// Mock data generator
function generateMockAssets(count: number = 10): Asset[] {
  const assets: Asset[] = [];
  const statuses: ('active' | 'inactive')[] = ['active', 'active', 'active', 'inactive'];
  
  for (let i = 1; i <= count; i++) {
    assets.push({
      id: `asset-${i}`,
      name: `Asset ${i}`,
      status: statuses[Math.floor(Math.random() * statuses.length)],
      createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
      metadata: {
        category: ['Electronics', 'Machinery', 'Vehicles', 'Tools'][Math.floor(Math.random() * 4)],
        location: ['Warehouse A', 'Warehouse B', 'In Transit'][Math.floor(Math.random() * 3)],
      },
    });
  }
  
  return assets;
}

// Mock assets storage
let mockAssets: Asset[] = generateMockAssets(15);

export const assetAPI = {
  // List all assets with optional filters
  list: async (filters?: AssetFilters): Promise<Asset[]> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    let filtered = [...mockAssets];
    
    if (filters?.status) {
      filtered = filtered.filter(asset => asset.status === filters.status);
    }
    
    if (filters?.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(asset =>
        asset.name.toLowerCase().includes(searchLower) ||
        asset.id.toLowerCase().includes(searchLower)
      );
    }
    
    return filtered;
  },

  // Get asset by ID
  getById: async (id: string): Promise<Asset> => {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const asset = mockAssets.find(a => a.id === id);
    if (!asset) {
      throw new Error(`Asset with id ${id} not found`);
    }
    
    return asset;
  },

  // Create new asset
  create: async (data: CreateAssetRequest): Promise<Asset> => {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const newAsset: Asset = {
      id: `asset-${Date.now()}`,
      name: data.name,
      status: 'active',
      createdAt: new Date(),
      metadata: data.metadata,
    };
    
    mockAssets.push(newAsset);
    return newAsset;
  },

  // Update asset
  update: async (id: string, data: Partial<Asset>): Promise<Asset> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const index = mockAssets.findIndex(a => a.id === id);
    if (index === -1) {
      throw new Error(`Asset with id ${id} not found`);
    }
    
    mockAssets[index] = { ...mockAssets[index], ...data };
    return mockAssets[index];
  },

  // Delete asset
  delete: async (id: string): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const index = mockAssets.findIndex(a => a.id === id);
    if (index !== -1) {
      mockAssets.splice(index, 1);
    }
  },
};

// Future: Replace with real API calls
// export const assetAPI = {
//   list: (filters?: AssetFilters) => apiClient.get<Asset[]>(API_ENDPOINTS.ASSETS),
//   getById: (id: string) => apiClient.get<Asset>(API_ENDPOINTS.ASSET_BY_ID(id)),
//   create: (data: CreateAssetRequest) => apiClient.post<Asset>(API_ENDPOINTS.ASSETS, data),
//   update: (id: string, data: Partial<Asset>) => apiClient.put<Asset>(API_ENDPOINTS.ASSET_BY_ID(id), data),
//   delete: (id: string) => apiClient.delete<void>(API_ENDPOINTS.ASSET_BY_ID(id)),
// };

import { DashboardStats } from '@/types/dashboard';
import { scanAPI } from './scans';

export const dashboardAPI = {
  // Get dashboard statistics
  getStats: async (): Promise<DashboardStats> => {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const allScans = await scanAPI.list();
    const successfulScans = allScans.filter(s => s.success);
    const failedScans = allScans.filter(s => !s.success);
    
    const totalScans = allScans.length;
    const failedApiRequests = failedScans.length;
    const successRate = totalScans > 0 ? (successfulScans.length / totalScans) * 100 : 100;
    
    // Calculate average trust score
    const trustScores = successfulScans
      .map(s => s.trustScore || 0)
      .filter(score => score > 0);
    const avgTrustScore = trustScores.length > 0
      ? trustScores.reduce((sum, score) => sum + score, 0) / trustScores.length
      : 0.95;
    
    return {
      totalScans,
      trustScore: Math.round(avgTrustScore * 100),
      failedApiRequests,
      successRate: Math.round(successRate * 100) / 100,
    };
  },
};

// Future: Replace with real API call
// export const dashboardAPI = {
//   getStats: () => apiClient.get<DashboardStats>(API_ENDPOINTS.DASHBOARD_STATS),
// };

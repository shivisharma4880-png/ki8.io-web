import { LicenseInfo, LicenseVerificationResponse, CreditTopUpRequest, CreditTopUpResponse, LicenseQRData } from '@/types/license';

// Mock API - Replace with real API calls
export const licenseAPI = {
  // Generate license QR code data
  generateLicenseQR: async (licenseKey: string, appId: string): Promise<LicenseQRData> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return {
      licenseKey,
      appId,
      timestamp: Date.now(),
      nonce: Math.random().toString(36).substring(2, 15),
    };
  },

  // Verify license from QR code scan
  verifyLicense: async (qrData: LicenseQRData): Promise<LicenseVerificationResponse> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Mock verification - in production, this would validate the license key and nonce
    const mockLicense: LicenseInfo = {
      licenseKey: qrData.licenseKey,
      appId: qrData.appId,
      appName: 'Sample Licensed App',
      credits: 150,
      status: 'active',
      createdAt: new Date().toISOString(),
    };
    
    return {
      valid: true,
      license: mockLicense,
    };
  },

  // Get license info by key
  getLicenseInfo: async (licenseKey: string): Promise<LicenseInfo> => {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    return {
      licenseKey,
      appId: 'app-123',
      appName: 'Sample Licensed App',
      credits: 150,
      status: 'active',
      createdAt: new Date().toISOString(),
    };
  },

  // Top up credits
  topUpCredits: async (request: CreditTopUpRequest): Promise<CreditTopUpResponse> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock top-up - in production, this would process payment
    const mockNewBalance = 150 + request.amount;
    
    return {
      success: true,
      newBalance: mockNewBalance,
      transactionId: `txn-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      message: `Successfully added ${request.amount} credits`,
    };
  },

  // Check credit balance
  getCreditBalance: async (licenseKey: string): Promise<number> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return 150; // Mock balance
  },
};

// Future: Replace with real API calls
// export const licenseAPI = {
//   generateLicenseQR: (licenseKey: string, appId: string) =>
//     apiClient.post<LicenseQRData>('/v1/license/qr', { licenseKey, appId }),
//   verifyLicense: (qrData: LicenseQRData) =>
//     apiClient.post<LicenseVerificationResponse>('/v1/license/verify', qrData),
//   getLicenseInfo: (licenseKey: string) =>
//     apiClient.get<LicenseInfo>(`/v1/license/${licenseKey}`),
//   topUpCredits: (request: CreditTopUpRequest) =>
//     apiClient.post<CreditTopUpResponse>('/v1/license/topup', request),
//   getCreditBalance: (licenseKey: string) =>
//     apiClient.get<{ balance: number }>(`/v1/license/${licenseKey}/credits`).then(r => r.balance),
// };

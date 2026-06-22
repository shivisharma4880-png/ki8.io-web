export interface LicenseInfo {
  licenseKey: string;
  appId: string;
  appName: string;
  userId?: string;
  credits: number;
  status: 'active' | 'expired' | 'suspended';
  expiresAt?: string;
  createdAt: string;
}

export interface LicenseQRData {
  licenseKey: string;
  appId: string;
  timestamp: number;
  nonce: string;
}

export interface CreditTopUpRequest {
  licenseKey: string;
  amount: number;
  paymentMethod?: string;
}

export interface CreditTopUpResponse {
  success: boolean;
  newBalance: number;
  transactionId: string;
  message?: string;
}

export interface LicenseVerificationResponse {
  valid: boolean;
  license?: LicenseInfo;
  message?: string;
}

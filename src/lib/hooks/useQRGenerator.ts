import { useState } from 'react';
import { QRGenerationRequest, QRGenerationResponse } from '@/types/dashboard';
import { qrAPI } from '@/lib/api/qr';

export function useQRGenerator() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [qrData, setQrData] = useState<string>('');

  const generateQR = async (request: QRGenerationRequest) => {
    try {
      setLoading(true);
      setError(null);
      
      // For now, we'll generate the QR code data URL client-side
      // In the future, this will call the backend API
      const payload = typeof request.payload === 'string'
        ? request.payload
        : JSON.stringify(request.payload || { assetId: request.assetId });
      
      // Store the payload for QR code generation
      setQrData(payload);
      
      const response = await qrAPI.generate(request);
      return response;
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to generate QR code');
      setError(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return {
    generateQR,
    qrData,
    loading,
    error,
  };
}

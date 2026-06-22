# Ki8 Licensing System

A secure licensing and credit management system for applications licensed through Ki8.

## Overview

The Ki8 licensing system allows applications to:
1. Display a QR code on startup for license verification
2. Enable users to check their credit balance
3. Allow users to top up credits
4. Automatically close the verification screen after successful top-up

## Components

### `LicenseQRDisplay`

Component for apps to display on startup. Shows a QR code that users can scan.

**Props:**
- `licenseKey` (string, required): The license key for the application
- `appId` (string, required): Unique identifier for the application
- `appName` (string, optional): Display name of the application
- `onClose` (function, optional): Callback when QR display is closed

**Usage:**
```tsx
import { LicenseQRDisplay } from '@/components/license/LicenseQRDisplay';

function AppStartup() {
  return (
    <LicenseQRDisplay
      licenseKey="LIC-2026-ABC123XYZ"
      appId="app-sample-001"
      appName="My Licensed App"
      onClose={() => {
        // App can proceed after user scans QR
      }}
    />
  );
}
```

### `CreditTopUp`

Component for users to top up their credits.

**Props:**
- `licenseKey` (string, required): The license key
- `currentBalance` (number, required): Current credit balance
- `onTopUpSuccess` (function, optional): Callback when top-up succeeds
- `onClose` (function, optional): Callback to close the component

## Flow

1. **App Startup**: App displays `LicenseQRDisplay` component with QR code
2. **User Scans**: User scans QR code with phone camera
3. **Verification Page**: Opens `/license/verify` with license information
4. **Credit Display**: Shows current balance and top-up option
5. **Top-Up**: User can top up credits
6. **Auto-Close**: After successful top-up, page closes automatically

## API Integration

The licensing system uses the `licenseAPI` from `@/lib/api/license`:

- `generateLicenseQR()`: Generate QR code data
- `verifyLicense()`: Verify license from scanned QR code
- `getLicenseInfo()`: Get license information
- `topUpCredits()`: Add credits to license
- `getCreditBalance()`: Check current credit balance

## Security

- QR codes include timestamp and nonce for security
- License keys are validated server-side
- Credit transactions are processed securely
- QR codes expire after a set time period

## Example Integration

```tsx
'use client';

import { useState, useEffect } from 'react';
import { LicenseQRDisplay } from '@/components/license/LicenseQRDisplay';
import { licenseAPI } from '@/lib/api/license';

export function LicensedApp() {
  const [showQR, setShowQR] = useState(true);
  const [canProceed, setCanProceed] = useState(false);

  const handleQRClose = async () => {
    // Check if user has sufficient credits
    const balance = await licenseAPI.getCreditBalance('LIC-2026-ABC123XYZ');
    if (balance > 0) {
      setCanProceed(true);
      setShowQR(false);
    }
  };

  if (showQR) {
    return (
      <LicenseQRDisplay
        licenseKey="LIC-2026-ABC123XYZ"
        appId="app-sample-001"
        appName="My Licensed App"
        onClose={handleQRClose}
      />
    );
  }

  if (!canProceed) {
    return <div>Insufficient credits. Please top up.</div>;
  }

  return <div>App content here...</div>;
}
```

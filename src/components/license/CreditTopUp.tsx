'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card/Card';
import { Button } from '@/components/ui/Button/Button';
import { Input } from '@/components/ui/Input/Input';
import { licenseAPI } from '@/lib/api/license';
import { CreditTopUpRequest } from '@/types/license';
import { Coins, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

interface CreditTopUpProps {
  licenseKey: string;
  currentBalance: number;
  onTopUpSuccess?: (newBalance: number) => void;
  onClose?: () => void;
}

const TOP_UP_AMOUNTS = [10, 25, 50, 100, 250, 500];

export function CreditTopUp({ 
  licenseKey, 
  currentBalance,
  onTopUpSuccess,
  onClose 
}: CreditTopUpProps) {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [newBalance, setNewBalance] = useState<number | null>(null);

  const handleTopUp = async () => {
    const amount = selectedAmount || parseFloat(customAmount);
    
    if (!amount || amount <= 0) {
      setError('Please select or enter a valid amount');
      return;
    }

    if (amount < 1) {
      setError('Minimum top-up amount is 1 credit');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      const request: CreditTopUpRequest = {
        licenseKey,
        amount: Math.floor(amount),
      };

      const response = await licenseAPI.topUpCredits(request);
      
      if (response.success) {
        setSuccess(true);
        setNewBalance(response.newBalance);
        
        // Call success callback
        if (onTopUpSuccess) {
          onTopUpSuccess(response.newBalance);
        }
        
        // Auto-close after 2 seconds
        setTimeout(() => {
          if (onClose) {
            onClose();
          }
        }, 2000);
      } else {
        setError(response.message || 'Top-up failed. Please try again.');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to top up credits');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col items-center text-center space-y-4 py-4">
            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center">
              <CheckCircle2 className="text-green-400" size={32} />
            </div>
            <div>
              <h3 className="text-xl font-heading font-bold text-text-main mb-2">
                Top-up Successful!
              </h3>
              <p className="text-text-muted mb-4">
                Your credits have been added successfully.
              </p>
              <div className="bg-primary/10 border border-primary/30 rounded-lg p-4 mb-4">
                <p className="text-sm text-text-muted mb-1">New Balance</p>
                <p className="text-3xl font-bold text-primary">{newBalance || currentBalance}</p>
                <p className="text-xs text-text-muted mt-1">credits</p>
              </div>
              <p className="text-sm text-text-muted">
                This window will close automatically...
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Coins className="text-primary" size={24} />
          Top Up Credits
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Current Balance */}
        <div className="bg-bg-dark border border-border rounded-lg p-4">
          <p className="text-sm text-text-muted mb-1">Current Balance</p>
          <p className="text-3xl font-bold text-text-main">{currentBalance}</p>
          <p className="text-xs text-text-muted mt-1">credits</p>
        </div>

        {/* Quick Amount Selection */}
        <div>
          <p className="text-sm font-medium text-text-main mb-3">Select Amount</p>
          <div className="grid grid-cols-3 gap-2">
            {TOP_UP_AMOUNTS.map((amount) => (
              <Button
                key={amount}
                variant={selectedAmount === amount ? 'primary' : 'outline'}
                size="sm"
                onClick={() => {
                  setSelectedAmount(amount);
                  setCustomAmount('');
                }}
                className="w-full"
              >
                {amount}
              </Button>
            ))}
          </div>
        </div>

        {/* Custom Amount */}
        <div>
          <Input
            label="Or Enter Custom Amount"
            type="number"
            min="1"
            step="1"
            placeholder="Enter amount"
            value={customAmount}
            onChange={(e) => {
              setCustomAmount(e.target.value);
              setSelectedAmount(null);
            }}
          />
        </div>

        {/* Error Message */}
        {error && (
          <div className="flex items-start gap-2 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
            <AlertCircle className="text-red-400 flex-shrink-0 mt-0.5" size={18} />
            <p className="text-sm text-red-400">{error}</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2">
          {onClose && (
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1"
              disabled={loading}
            >
              Cancel
            </Button>
          )}
          <Button
            onClick={handleTopUp}
            disabled={loading || (!selectedAmount && !customAmount)}
            className="flex-1"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 animate-spin" size={16} />
                Processing...
              </>
            ) : (
              <>
                <Coins className="mr-2" size={16} />
                Top Up
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

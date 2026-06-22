import { ReactNode } from 'react';
import { Card, CardContent } from '@/components/ui/Card/Card';
import clsx from 'clsx';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon?: ReactNode;
  trend?: {
    value: number;
    label: string;
  };
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'error';
}

export function StatsCard({ title, value, icon, trend, variant = 'default' }: StatsCardProps) {
  return (
    <Card variant="elevated" className="relative overflow-hidden">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-text-muted mb-1">{title}</p>
          <p
            className={clsx('text-3xl font-heading font-bold', {
              'text-text-main': variant === 'default',
              'text-primary': variant === 'primary',
              'text-green-400': variant === 'success',
              'text-yellow-400': variant === 'warning',
              'text-red-400': variant === 'error',
            })}
          >
            {typeof value === 'number' ? value.toLocaleString() : value}
          </p>
          {trend && (
            <p className="text-xs text-text-muted mt-2">
              <span className={trend.value >= 0 ? 'text-green-400' : 'text-red-400'}>
                {trend.value >= 0 ? '+' : ''}
                {trend.value}%
              </span>{' '}
              {trend.label}
            </p>
          )}
        </div>
        {icon && (
          <div className="text-text-muted opacity-50">{icon}</div>
        )}
      </div>
    </Card>
  );
}

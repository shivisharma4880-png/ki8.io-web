import { HTMLAttributes } from 'react';
import clsx from 'clsx';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'error' | 'primary';
  children: React.ReactNode;
}

export function Badge({ variant = 'default', children, className, ...props }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        {
          'bg-bg-card text-text-main border border-border': variant === 'default',
          'bg-green-500/20 text-green-400 border border-green-500/30': variant === 'success',
          'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30': variant === 'warning',
          'bg-red-500/20 text-red-400 border border-red-500/30': variant === 'error',
          'bg-primary/20 text-primary border border-primary/30': variant === 'primary',
        },
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

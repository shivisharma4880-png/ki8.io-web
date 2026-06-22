'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, QrCode, Package, BarChart3, Code, Key } from 'lucide-react';
import clsx from 'clsx';

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname();

  // Determine which nav items to show based on the current route
  const isOpsDashboard = pathname?.startsWith('/dashboard/ops');
  const isSupportDashboard = pathname?.startsWith('/dashboard/customer-support');
  const isAdminDashboard = pathname?.startsWith('/dashboard/admin');
  const isPartnerDashboard = pathname?.startsWith('/dashboard/partner');

  let navItems: Array<{ href: string; label: string; icon: any }> = [];

  if (isOpsDashboard) {
    navItems = [
      { href: '/dashboard/ops', label: 'Dashboard', icon: LayoutDashboard },
    ];
  } else if (isSupportDashboard) {
    navItems = [
      { href: '/dashboard/customer-support', label: 'Support', icon: LayoutDashboard },
    ];
  } else if (isAdminDashboard) {
    navItems = [
      { href: '/dashboard/admin', label: 'Dashboard', icon: LayoutDashboard },
    ];
  } else {
    // Partner dashboard - full navigation
    navItems = [
      { href: '/dashboard/partner', label: 'Dashboard', icon: LayoutDashboard },
      { href: '/dashboard/partner/qr', label: 'QR Generator', icon: QrCode },
      { href: '/dashboard/partner/assets', label: 'Assets', icon: Package },
      { href: '/dashboard/partner/analytics', label: 'Analytics', icon: BarChart3 },
      { href: '/dashboard/partner/developer-mode', label: 'Developer mode', icon: Code },
      { href: '/dashboard/partner/licensing', label: 'Licensing', icon: Key },
    ];
  }

  return (
    <aside className={clsx('w-64 bg-bg-card border-r border-border h-full', className)}>
      <div className="p-6">
        <Link href="/" className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-bg-dark font-heading font-bold text-xl">K</span>
          </div>
          <span className="text-xl font-heading font-bold text-text-main">ki8.io</span>
        </Link>

        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || pathname?.startsWith(item.href + '/');
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  'flex items-center gap-3 px-4 py-2 rounded-lg transition-colors',
                  {
                    'bg-primary/10 text-primary border border-primary/30': isActive,
                    'text-text-muted hover:text-text-main hover:bg-bg-dark': !isActive,
                  }
                )}
              >
                <Icon size={20} />
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}

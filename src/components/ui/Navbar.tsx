'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function Navbar() {
  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 h-16',
        'bg-white/5 backdrop-blur-xl',
        'border-b border-white/10',
        'flex items-center justify-between px-6'
      )}
    >
      <Link href="/" className="flex items-center gap-2">
        <span className="text-brand-purple text-xl font-bold tracking-tight">
          WZY
        </span>
        <span className="text-text-primary text-sm font-medium hidden sm:inline">
          微专业信息聚合平台
        </span>
      </Link>

      <div className="flex items-center gap-4">
        <Link
          href="/"
          className="text-text-secondary hover:text-text-primary text-sm transition-colors duration-200"
        >
          看板
        </Link>
        <Link
          href="/register"
          className={cn(
            'px-4 py-1.5 rounded-lg text-sm font-medium',
            'bg-brand-purple/20 text-brand-purple-light',
            'border border-brand-purple/30',
            'hover:bg-brand-purple/30 transition-colors duration-200'
          )}
        >
          注册
        </Link>
      </div>
    </nav>
  );
}

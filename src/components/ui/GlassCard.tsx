'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export default function GlassCard({ children, className, onClick }: GlassCardProps) {
  return (
    <motion.div
      onClick={onClick}
      className={cn(
        'relative rounded-2xl bg-white/5 backdrop-blur-md',
        'border border-white/10',
        'shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]',
        'cursor-pointer overflow-hidden',
        className
      )}
      whileHover={{
        y: -6,
        boxShadow: '0 8px 30px rgba(124, 58, 237, 0.25), inset 0 1px 1px rgba(255,255,255,0.08)',
        borderColor: 'rgba(124, 58, 237, 0.3)',
        background: 'rgba(255, 255, 255, 0.08)',
        transition: {
          duration: 0.3,
          ease: [0.4, 0, 0.2, 1],
        },
      }}
      transition={{
        duration: 0.3,
        ease: [0.4, 0, 0.2, 1],
      }}
    >
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

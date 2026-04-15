'use client';

import { useAuthStore } from '@/store/useAuthStore';
import CollegeNav from '@/components/features/CollegeNav';
import MajorList from '@/components/features/MajorList';
import MajorDetailPanel from '@/components/features/MajorDetailPanel';
import { cn } from '@/lib/utils';

export default function Home() {
  const activeMajorId = useAuthStore((s) => s.activeMajorId);

  return (
    <>
      <div
        className={cn(
          'flex min-h-[calc(100vh-4rem)] transition-all duration-500 ease-out origin-center',
          activeMajorId
            ? 'brightness-50 blur-sm scale-[0.98]'
            : 'brightness-100 blur-0 scale-100'
        )}
      >
        <CollegeNav />
        <MajorList />
      </div>

      <MajorDetailPanel />
    </>
  );
}

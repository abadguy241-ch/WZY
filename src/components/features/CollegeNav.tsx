'use client';

import { useQuery } from '@tanstack/react-query';
import { useAuthStore } from '@/store/useAuthStore';
import { cn } from '@/lib/utils';

interface College {
  college_id: string;
  college_name: string;
}

interface ApiResponse {
  code: number;
  data: College[];
}

export default function CollegeNav() {
  const { activeCollegeId, setActiveCollegeId } = useAuthStore();

  const { data: colleges, isLoading } = useQuery<College[]>({
    queryKey: ['colleges'],
    queryFn: async () => {
      const res = await fetch('/api/v1/colleges');
      const json: ApiResponse = await res.json();
      return json.data;
    },
  });

  if (isLoading) {
    return (
      <aside className="w-56 shrink-0 p-4 space-y-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-10 rounded-xl bg-white/5 animate-pulse"
          />
        ))}
      </aside>
    );
  }

  return (
    <aside className="w-56 shrink-0 p-4 space-y-1.5">
      <button
        onClick={() => setActiveCollegeId(null)}
        className={cn(
          'w-full text-left px-4 py-2.5 rounded-xl text-sm transition-all duration-200',
          activeCollegeId === null
            ? 'bg-brand-purple/20 text-brand-purple-light border border-brand-purple/30 shadow-glow'
            : 'text-text-secondary hover:bg-white/5 hover:text-text-primary border border-transparent'
        )}
      >
        全部学院
      </button>

      {colleges?.map((college) => (
        <button
          key={college.college_id}
          onClick={() => setActiveCollegeId(college.college_id)}
          className={cn(
            'w-full text-left px-4 py-2.5 rounded-xl text-sm transition-all duration-200 truncate',
            activeCollegeId === college.college_id
              ? 'bg-brand-purple/20 text-brand-purple-light border border-brand-purple/30 shadow-glow'
              : 'text-text-secondary hover:bg-white/5 hover:text-text-primary border border-transparent'
          )}
        >
          {college.college_name}
        </button>
      ))}
    </aside>
  );
}

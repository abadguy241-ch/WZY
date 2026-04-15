'use client';

import { useQuery } from '@tanstack/react-query';
import { useAuthStore } from '@/store/useAuthStore';
import GlassCard from '@/components/ui/GlassCard';

interface MajorItem {
  major_id: string;
  major_name: string;
  director: string;
  keywords: string[];
}

interface ApiResponse {
  code: number;
  data: {
    total: number;
    list: MajorItem[];
  };
}

export default function MajorList() {
  const { activeCollegeId, setActiveMajorId } = useAuthStore();

  const { data: majors, isLoading } = useQuery<MajorItem[]>({
    queryKey: ['micro-majors', activeCollegeId],
    queryFn: async () => {
      const url = activeCollegeId
        ? `/api/v1/micro-majors?college_id=${activeCollegeId}`
        : '/api/v1/micro-majors';
      const res = await fetch(url);
      const json: ApiResponse = await res.json();
      return json.data.list;
    },
  });

  if (isLoading) {
    return (
      <div className="flex-1 p-4 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-48 rounded-2xl bg-white/5 animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (!majors || majors.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <p className="text-text-muted text-sm">暂无微专业数据</p>
      </div>
    );
  }

  return (
    <div className="flex-1 p-4 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 auto-rows-min">
      {majors.map((major) => (
        <GlassCard key={major.major_id} className="p-5" onClick={() => setActiveMajorId(major.major_id)}>
          <h3 className="text-text-primary font-semibold text-base mb-2 line-clamp-2">
            {major.major_name}
          </h3>
          <p className="text-text-secondary text-sm mb-3">
            负责人：{major.director}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {major.keywords.map((kw, i) => (
              <span
                key={i}
                className="px-2 py-0.5 rounded-md bg-brand-purple/15 text-brand-purple-light text-xs"
              >
                {kw}
              </span>
            ))}
          </div>
        </GlassCard>
      ))}
    </div>
  );
}

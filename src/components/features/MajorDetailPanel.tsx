'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { useAuthStore } from '@/store/useAuthStore';

interface MajorDetail {
  major_id: string;
  college_name: string;
  major_name: string;
  director: string;
  introduction: string;
  objectives: string;
  courses: string[];
  target_audience: string;
  contact_person: string;
  contact_info: string;
  enrollment_channel: string;
}

interface ApiResponse {
  code: number;
  data: MajorDetail;
}

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const panelVariants = {
  hidden: { x: '100%' },
  visible: {
    x: 0,
    transition: { ease: [0.32, 0.72, 0, 1], duration: 0.45 },
  },
  exit: {
    x: '100%',
    transition: { ease: [0.32, 0.72, 0, 1], duration: 0.35 },
  },
};

function FieldBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-5">
      <h4 className="text-brand-purple/80 text-xs font-medium uppercase tracking-wider mb-1.5">
        {label}
      </h4>
      <div className="text-gray-200 text-sm leading-relaxed">{children}</div>
    </div>
  );
}

export default function MajorDetailPanel() {
  const { activeMajorId, setActiveMajorId } = useAuthStore();

  const { data: major, isLoading } = useQuery<MajorDetail>({
    queryKey: ['major-detail', activeMajorId],
    queryFn: async () => {
      const res = await fetch(`/api/v1/micro-majors/${activeMajorId}`);
      const json: ApiResponse = await res.json();
      return json.data;
    },
    enabled: !!activeMajorId,
  });

  const close = () => setActiveMajorId(null);

  return (
    <AnimatePresence>
      {activeMajorId && (
        <>
          <motion.div
            key="overlay"
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.35 }}
            onClick={close}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          />

          <motion.aside
            key="panel"
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-0 right-0 h-screen w-[480px] max-w-[90vw] z-50 flex flex-col"
          >
            <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-brand-purple/40 via-white/10 to-brand-purple/40" />

            <div className="flex-1 overflow-y-auto bg-[#0a0a0a]/80 backdrop-blur-2xl p-8">
              {isLoading ? (
                <div className="space-y-4">
                  <div className="h-8 w-3/4 rounded-lg bg-white/5 animate-pulse" />
                  <div className="h-4 w-1/2 rounded-lg bg-white/5 animate-pulse" />
                  <div className="h-32 w-full rounded-lg bg-white/5 animate-pulse" />
                  <div className="h-24 w-full rounded-lg bg-white/5 animate-pulse" />
                </div>
              ) : major ? (
                <>
                  <div className="flex items-start justify-between mb-8">
                    <div>
                      <h2 className="text-xl font-bold text-text-primary mb-1">
                        {major.major_name}
                      </h2>
                      <p className="text-text-muted text-sm">{major.college_name}</p>
                    </div>
                    <button
                      onClick={close}
                      className="p-2 rounded-lg hover:bg-white/10 text-text-muted hover:text-text-primary transition-colors"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                  </div>

                  <FieldBlock label="负责人">{major.director}</FieldBlock>

                  <FieldBlock label="培养目标">{major.objectives}</FieldBlock>

                  <FieldBlock label="专业简介">{major.introduction}</FieldBlock>

                  <FieldBlock label="课程体系">
                    <div className="flex flex-wrap gap-2">
                      {major.courses.map((course, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 rounded-lg bg-brand-purple/10 border border-brand-purple/20 text-brand-purple-light text-xs"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </FieldBlock>

                  <FieldBlock label="招生对象">{major.target_audience}</FieldBlock>

                  <FieldBlock label="联系人">{major.contact_person}</FieldBlock>

                  <FieldBlock label="联系方式">{major.contact_info}</FieldBlock>

                  <FieldBlock label="报名渠道">{major.enrollment_channel}</FieldBlock>
                </>
              ) : (
                <p className="text-text-muted text-sm">数据加载失败</p>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

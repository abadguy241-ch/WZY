'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';
import { cn } from '@/lib/utils';

const registerSchema = z.object({
  student_id: z
    .string()
    .min(1, '学号不能为空')
    .regex(/^\d{8,15}$/, '学号格式不合法，请输入8-15位数字'),
  gender: z.string().min(1, '请选择性别'),
  grade: z.string().min(1, '请选择年级'),
  major: z.string().min(1, '专业不能为空'),
  contact: z
    .string()
    .min(1, '联系方式不能为空')
    .min(3, '联系方式至少3个字符'),
});

type RegisterFormData = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const { setToken, setUserInfo } = useAuthStore();
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    setServerError('');
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/v1/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (json.code === 200) {
        setToken(json.data.token);
        setUserInfo({
          user_id: json.data.user_id,
          student_id: data.student_id,
          gender: data.gender,
          grade: data.grade,
          major: data.major,
          contact: data.contact,
        });
        router.push('/');
      } else {
        setServerError(json.msg || '注册失败，请重试');
      }
    } catch {
      setServerError('网络错误，请检查连接后重试');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (hasError: boolean) =>
    cn(
      'w-full px-4 py-3 rounded-xl bg-white/5 border text-text-primary placeholder:text-text-muted',
      'focus:outline-none focus:ring-2 focus:ring-brand-purple/50 transition-all duration-200',
      hasError
        ? 'border-red-500/70 focus:ring-red-500/30'
        : 'border-white/10 focus:border-brand-purple/40'
    );

  const selectClass = (hasError: boolean) =>
    cn(
      'w-full px-4 py-3 rounded-xl bg-white/5 border text-text-primary appearance-none',
      'focus:outline-none focus:ring-2 focus:ring-brand-purple/50 transition-all duration-200',
      hasError
        ? 'border-red-500/70 focus:ring-red-500/30'
        : 'border-white/10 focus:border-brand-purple/40'
    );

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <div
        className={cn(
          'w-full max-w-md rounded-2xl p-8',
          'bg-white/5 backdrop-blur-md',
          'border border-white/10',
          'shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]'
        )}
      >
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />

        <div className="relative z-10">
          <h1 className="text-2xl font-bold text-text-primary mb-2 text-center">
            创建账户
          </h1>
          <p className="text-text-secondary text-sm mb-8 text-center">
            填写以下信息完成注册
          </p>

          {serverError && (
            <div className="mb-6 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="block text-text-secondary text-sm mb-1.5">
                学号
              </label>
              <input
                type="text"
                placeholder="请输入8-15位学号"
                className={inputClass(!!errors.student_id)}
                {...register('student_id')}
              />
              {errors.student_id && (
                <p className="mt-1.5 text-red-400 text-xs">
                  {errors.student_id.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-text-secondary text-sm mb-1.5">
                性别
              </label>
              <select
                className={selectClass(!!errors.gender)}
                defaultValue=""
                {...register('gender')}
              >
                <option value="" disabled className="bg-surface-dark">
                  请选择
                </option>
                <option value="男" className="bg-surface-dark">
                  男
                </option>
                <option value="女" className="bg-surface-dark">
                  女
                </option>
                <option value="其他" className="bg-surface-dark">
                  其他
                </option>
              </select>
              {errors.gender && (
                <p className="mt-1.5 text-red-400 text-xs">
                  {errors.gender.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-text-secondary text-sm mb-1.5">
                年级
              </label>
              <select
                className={selectClass(!!errors.grade)}
                defaultValue=""
                {...register('grade')}
              >
                <option value="" disabled className="bg-surface-dark">
                  请选择
                </option>
                <option value="大一" className="bg-surface-dark">
                  大一
                </option>
                <option value="大二" className="bg-surface-dark">
                  大二
                </option>
                <option value="大三" className="bg-surface-dark">
                  大三
                </option>
                <option value="大四" className="bg-surface-dark">
                  大四
                </option>
              </select>
              {errors.grade && (
                <p className="mt-1.5 text-red-400 text-xs">
                  {errors.grade.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-text-secondary text-sm mb-1.5">
                所属专业
              </label>
              <input
                type="text"
                placeholder="如：软件工程"
                className={inputClass(!!errors.major)}
                {...register('major')}
              />
              {errors.major && (
                <p className="mt-1.5 text-red-400 text-xs">
                  {errors.major.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-text-secondary text-sm mb-1.5">
                联系方式
              </label>
              <input
                type="text"
                placeholder="QQ/微信/电话"
                className={inputClass(!!errors.contact)}
                {...register('contact')}
              />
              {errors.contact && (
                <p className="mt-1.5 text-red-400 text-xs">
                  {errors.contact.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={cn(
                'w-full py-3 rounded-xl font-medium text-sm',
                'bg-brand-purple hover:bg-brand-purple-light',
                'border border-brand-purple/50',
                'text-white transition-all duration-200',
                'disabled:opacity-50 disabled:cursor-not-allowed',
                'hover:shadow-[0_0_20px_rgba(124,58,237,0.3)]'
              )}
            >
              {isSubmitting ? '注册中...' : '注册'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

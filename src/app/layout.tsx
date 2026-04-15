import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/ui/Navbar';
import QueryProvider from '@/components/providers/QueryProvider';

export const metadata: Metadata = {
  title: '微专业信息聚合平台',
  description: '专注本校微专业与辅修资源聚合的Web端信息查询与决策辅助平台',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="bg-surface-dark min-h-screen text-text-primary">
        <QueryProvider>
          <Navbar />
          <main className="pt-16 min-h-screen">{children}</main>
        </QueryProvider>
      </body>
    </html>
  );
}

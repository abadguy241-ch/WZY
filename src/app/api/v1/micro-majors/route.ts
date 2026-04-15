import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const collegeId = searchParams.get('college_id');
    const limit = parseInt(searchParams.get('limit') || '20', 10);
    const page = parseInt(searchParams.get('page') || '1', 10);

    const where = collegeId ? { college_name: { contains: '' } } : {};

    if (collegeId) {
      const college = await prisma.college.findUnique({
        where: { college_id: collegeId },
      });

      if (!college) {
        return NextResponse.json(
          { code: 40401, msg: '请求的学院数据不存在', data: null },
          { status: 404 }
        );
      }

      const majors = await prisma.microMajor.findMany({
        where: { college_name: college.college_name },
        select: {
          major_id: true,
          major_name: true,
          director: true,
          keywords: true,
        },
        take: limit,
        skip: (page - 1) * limit,
        orderBy: { major_id: 'asc' },
      });

      const total = await prisma.microMajor.count({
        where: { college_name: college.college_name },
      });

      const list = majors.map((m) => ({
        major_id: m.major_id,
        major_name: m.major_name,
        director: m.director,
        keywords: safeParseJSON<string[]>(m.keywords, []),
      }));

      return NextResponse.json({
        code: 200,
        msg: 'success',
        data: { total, list },
      });
    }

    const majors = await prisma.microMajor.findMany({
      select: {
        major_id: true,
        major_name: true,
        director: true,
        keywords: true,
      },
      take: limit,
      skip: (page - 1) * limit,
      orderBy: { major_id: 'asc' },
    });

    const total = await prisma.microMajor.count();

    const list = majors.map((m) => ({
      major_id: m.major_id,
      major_name: m.major_name,
      director: m.director,
      keywords: safeParseJSON<string[]>(m.keywords, []),
    }));

    return NextResponse.json({
      code: 200,
      msg: 'success',
      data: { total, list },
    });
  } catch (error) {
    console.error('Micro-majors fetch error:', error);
    return NextResponse.json(
      { code: 50000, msg: '服务器内部错误，请稍后再试', data: null },
      { status: 500 }
    );
  }
}

function safeParseJSON<T>(value: string, fallback: T): T {
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

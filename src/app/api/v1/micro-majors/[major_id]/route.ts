import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

function safeParseJSON<T>(value: string, fallback: T): T {
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

export async function GET(
  _request: NextRequest,
  { params }: { params: { major_id: string } }
) {
  try {
    const { major_id } = params;

    const major = await prisma.microMajor.findUnique({
      where: { major_id },
    });

    if (!major) {
      return NextResponse.json(
        { code: 40401, msg: '请求的微专业数据不存在', data: null },
        { status: 404 }
      );
    }

    return NextResponse.json({
      code: 200,
      msg: 'success',
      data: {
        major_id: major.major_id,
        college_name: major.college_name,
        major_name: major.major_name,
        director: major.director,
        introduction: major.introduction,
        objectives: major.objectives,
        courses: safeParseJSON<string[]>(major.courses, []),
        target_audience: major.target_audience,
        contact_person: major.contact_person,
        contact_info: major.contact_info,
        enrollment_channel: major.enrollment_channel,
      },
    });
  } catch (error) {
    console.error('Micro-major detail error:', error);
    return NextResponse.json(
      { code: 50000, msg: '服务器内部错误，请稍后再试', data: null },
      { status: 500 }
    );
  }
}

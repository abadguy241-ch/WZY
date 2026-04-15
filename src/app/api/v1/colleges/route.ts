import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const colleges = await prisma.college.findMany({
      orderBy: { college_id: 'asc' },
    });

    return NextResponse.json({
      code: 200,
      msg: 'success',
      data: colleges,
    });
  } catch (error) {
    console.error('Colleges fetch error:', error);
    return NextResponse.json(
      { code: 50000, msg: '服务器内部错误，请稍后再试', data: null },
      { status: 500 }
    );
  }
}

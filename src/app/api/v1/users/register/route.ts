import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { randomBytes, createHash } from 'crypto';

function generateToken(userId: string): string {
  const payload = JSON.stringify({
    sub: userId,
    iat: Date.now(),
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
  });
  const header = Buffer.from('{"alg":"HS256","typ":"JWT"}').toString('base64url');
  const payloadEncoded = Buffer.from(payload).toString('base64url');
  const signature = createHash('sha256')
    .update(`${header}.${payloadEncoded}.wzy-secret`)
    .digest('base64url');
  return `${header}.${payloadEncoded}.${signature}`;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { student_id, gender, grade, major, contact } = body;

    if (!student_id || !gender || !grade || !major || !contact) {
      return NextResponse.json(
        { code: 40001, msg: '请求参数错误或缺失必填项', data: null },
        { status: 400 }
      );
    }

    if (!/^\d{8,15}$/.test(student_id)) {
      return NextResponse.json(
        { code: 40002, msg: '学号格式不合法，请检查后重试', data: null },
        { status: 400 }
      );
    }

    const existing = await prisma.user.findUnique({
      where: { student_id },
    });

    if (existing) {
      return NextResponse.json(
        { code: 40001, msg: '该学号已注册', data: null },
        { status: 400 }
      );
    }

    const user = await prisma.user.create({
      data: { student_id, gender, grade, major, contact },
    });

    const token = generateToken(user.user_id);

    return NextResponse.json({
      code: 200,
      msg: '注册成功',
      data: { token, user_id: user.user_id },
    });
  } catch (error) {
    console.error('Register error:', error);
    return NextResponse.json(
      { code: 50000, msg: '服务器内部错误，请稍后再试', data: null },
      { status: 500 }
    );
  }
}

import { NextResponse } from 'next/server';
import { verifyToken, getBearerToken } from '@/lib/auth';

export async function GET(request: Request) {
  const token = getBearerToken(request.headers.get('authorization'));
  if (!token) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }
  const payload = verifyToken(token);
  if (!payload) {
    return NextResponse.json({ error: 'Invalid or expired token' }, { status: 401 });
  }
  return NextResponse.json({ user: { id: payload.sub, email: payload.email } });
}

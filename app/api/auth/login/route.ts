import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { getPool } from '@/lib/db';
import { signToken } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body;
    if (!email || typeof email !== 'string' || !password || typeof password !== 'string') {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }
    const trimmedEmail = email.trim().toLowerCase();

    const client = await getPool().connect();
    try {
      const result = await client.query(
        'SELECT id, email, password_hash FROM users WHERE email = $1',
        [trimmedEmail]
      );
      if (result.rows.length === 0) {
        return NextResponse.json(
          { error: 'Invalid email or password' },
          { status: 401 }
        );
      }
      const row = result.rows[0];
      const match = await bcrypt.compare(password, row.password_hash);
      if (!match) {
        return NextResponse.json(
          { error: 'Invalid email or password' },
          { status: 401 }
        );
      }
      const token = signToken({ sub: row.id, email: row.email });
      return NextResponse.json({ token, user: { id: row.id, email: row.email } });
    } finally {
      client.release();
    }
  } catch (e) {
    console.error('Login error:', e);
    return NextResponse.json({ error: 'Login failed' }, { status: 500 });
  }
}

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
    if (trimmedEmail.length === 0 || password.length < 6) {
      return NextResponse.json(
        { error: 'Invalid email or password (min 6 characters)' },
        { status: 400 }
      );
    }

    const client = await getPool().connect();
    try {
      const existing = await client.query(
        'SELECT id FROM users WHERE email = $1',
        [trimmedEmail]
      );
      if (existing.rows.length > 0) {
        return NextResponse.json(
          { error: 'An account with this email already exists' },
          { status: 409 }
        );
      }
      const passwordHash = await bcrypt.hash(password, 10);
      const insert = await client.query(
        'INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id, email',
        [trimmedEmail, passwordHash]
      );
      const row = insert.rows[0];
      const token = signToken({ sub: row.id, email: row.email });
      return NextResponse.json({ token, user: { id: row.id, email: row.email } });
    } finally {
      client.release();
    }
  } catch (e) {
    console.error('Register error:', e);
    return NextResponse.json({ error: 'Registration failed' }, { status: 500 });
  }
}

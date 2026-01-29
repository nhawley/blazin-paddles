import { NextResponse } from 'next/server';
import { getPool } from '@/lib/db';
import { verifyToken, getBearerToken } from '@/lib/auth';

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const token = getBearerToken(_request.headers.get('authorization'));
  if (!token) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }
  const payload = verifyToken(token);
  if (!payload) {
    return NextResponse.json({ error: 'Invalid or expired token' }, { status: 401 });
  }

  const { id } = await params;
  if (!id) {
    return NextResponse.json({ error: 'Reservation id required' }, { status: 400 });
  }

  const client = await getPool().connect();
  try {
    const result = await client.query(
      'DELETE FROM reservations WHERE id = $1 AND user_id = $2 RETURNING id',
      [id, payload.sub]
    );
    if (result.rowCount === 0) {
      return NextResponse.json(
        { error: 'Reservation not found or you do not own it' },
        { status: 404 }
      );
    }
    return NextResponse.json({ ok: true });
  } finally {
    client.release();
  }
}

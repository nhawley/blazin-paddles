import { NextResponse } from 'next/server';
import { getPool } from '@/lib/db';
import { verifyToken, getBearerToken } from '@/lib/auth';

type DurationMins = 30 | 60 | 90 | 120;

function slotKey(court: string, date: string, hour: number) {
  return `${court}-${date}-${hour}`;
}

function hoursForDuration(d: DurationMins) {
  return d / 60;
}

export async function GET(request: Request) {
  const token = getBearerToken(request.headers.get('authorization'));
  const payload = token ? verifyToken(token) : null;
  const { searchParams } = new URL(request.url);
  const date = searchParams.get('date');
  const mine = searchParams.get('mine') === 'true';

  if (mine) {
    if (!payload) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }
    const client = await getPool().connect();
    try {
      const result = await client.query(
        `SELECT id, user_id, court, date::text, start_hour, duration_mins
         FROM reservations
         WHERE user_id = $1
         ORDER BY date ASC, start_hour ASC`,
        [payload.sub]
      );
      const reservations = result.rows.map((r) => ({
        id: r.id,
        court: r.court,
        date: r.date,
        startHour: r.start_hour,
        durationMins: r.duration_mins as DurationMins,
      }));
      return NextResponse.json({ reservations });
    } finally {
      client.release();
    }
  }

  if (date) {
    const client = await getPool().connect();
    try {
      const result = await client.query(
        `SELECT court, date::text, start_hour, duration_mins
         FROM reservations
         WHERE date = $1`,
        [date]
      );
      const set = new Set<string>();
      for (const r of result.rows) {
        const hours = hoursForDuration(r.duration_mins as DurationMins);
        for (let h = 0; h < hours; h++) {
          set.add(slotKey(r.court, r.date, r.start_hour + h));
        }
      }
      return NextResponse.json({ reservedSlots: Array.from(set) });
    } finally {
      client.release();
    }
  }

  return NextResponse.json({ error: 'Provide ?date=YYYY-MM-DD or ?mine=true' }, { status: 400 });
}

export async function POST(request: Request) {
  const token = getBearerToken(request.headers.get('authorization'));
  if (!token) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }
  const payload = verifyToken(token);
  if (!payload) {
    return NextResponse.json({ error: 'Invalid or expired token' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { court, date, startHour, durationMins } = body;
    if (
      !court ||
      typeof court !== 'string' ||
      !date ||
      typeof date !== 'string' ||
      typeof startHour !== 'number' ||
      !([30, 60, 90, 120] as number[]).includes(durationMins)
    ) {
      return NextResponse.json(
        { error: 'court, date, startHour, and durationMins (30|60|90|120) required' },
        { status: 400 }
      );
    }
    const dm = durationMins as DurationMins;
    const hours = hoursForDuration(dm);
    if (startHour < 6 || startHour + hours > 22) {
      return NextResponse.json(
        { error: 'Booking must be within 6:00–22:00' },
        { status: 400 }
      );
    }

    const client = await getPool().connect();
    try {
      const existing = await client.query(
        `SELECT court, date::text, start_hour, duration_mins
         FROM reservations
         WHERE date = $1`,
        [date]
      );
      const slots = new Set<string>();
      for (const r of existing.rows) {
        const h = hoursForDuration(r.duration_mins as DurationMins);
        for (let i = 0; i < h; i++) {
          slots.add(slotKey(r.court, r.date, r.start_hour + i));
        }
      }
      for (let h = 0; h < hours; h++) {
        const key = slotKey(court, date, startHour + h);
        if (slots.has(key)) {
          return NextResponse.json(
            { error: 'That time is already reserved.', conflict: true },
            { status: 409 }
          );
        }
        slots.add(key);
      }
      const insert = await client.query(
        `INSERT INTO reservations (user_id, court, date, start_hour, duration_mins)
         VALUES ($1, $2, $3::date, $4, $5)
         RETURNING id, court, date::text, start_hour, duration_mins`,
        [payload.sub, court, date, startHour, dm]
      );
      const row = insert.rows[0];
      return NextResponse.json({
        reservation: {
          id: row.id,
          court: row.court,
          date: row.date,
          startHour: row.start_hour,
          durationMins: row.duration_mins,
        },
      });
    } finally {
      client.release();
    }
  } catch (e) {
    console.error('Create reservation error:', e);
    return NextResponse.json({ error: 'Failed to create reservation' }, { status: 500 });
  }
}

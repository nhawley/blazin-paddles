import { Pool } from 'pg';

function getConnectionString(): string {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('DATABASE_URL environment variable is not set');
  }
  return connectionString;
}

let _pool: Pool | null = null;

export function getPool(): Pool {
  if (!_pool) {
    _pool = new Pool({
      connectionString: getConnectionString(),
      ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: true } : undefined,
    });
  }
  return _pool;
}

export type UserRow = {
  id: string;
  email: string;
  password_hash: string;
  created_at: Date;
};

export type ReservationRow = {
  id: string;
  user_id: string;
  court: string;
  date: string;
  start_hour: number;
  duration_mins: number;
  created_at: Date;
};

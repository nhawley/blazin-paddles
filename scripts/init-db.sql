-- Blazin' Paddles: initial schema for PostgreSQL

-- Users (for authentication)
CREATE TABLE IF NOT EXISTS users (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email      TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Reservations (court bookings; shared availability = one user's booking blocks that slot for everyone)
CREATE TABLE IF NOT EXISTS reservations (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  court        TEXT NOT NULL,
  date         DATE NOT NULL,
  start_hour    INTEGER NOT NULL CHECK (start_hour >= 6 AND start_hour <= 22),
  duration_mins INTEGER NOT NULL CHECK (duration_mins IN (30, 60, 90, 120)),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Prevent overlapping reservations: one row per (court, date, hour) blocked
-- We enforce in app logic: when creating, check no existing row overlaps the range [start_hour, start_hour + duration_mins/60)
CREATE INDEX IF NOT EXISTS idx_reservations_date_court ON reservations (date, court);
CREATE INDEX IF NOT EXISTS idx_reservations_user ON reservations (user_id);

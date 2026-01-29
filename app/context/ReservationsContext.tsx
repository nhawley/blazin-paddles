'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useAuth } from './AuthContext';

export type DurationMins = 30 | 60 | 90 | 120;

export type Reservation = {
  id: string;
  court: string;
  date: string;
  startHour: number;
  durationMins: DurationMins;
};

function formatDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function slotKey(court: string, date: string, hour: number): string {
  return `${court}-${date}-${hour}`;
}

type ReservationsContextValue = {
  reservations: Reservation[];
  loading: boolean;
  addReservation: (r: Omit<Reservation, 'id'>) => Promise<{ success: boolean; conflict?: string }>;
  removeReservation: (id: string) => Promise<void>;
  getReservedSlotsForDate: (date: string) => Set<string>;
  fetchReservedSlotsForDate: (date: string) => Promise<void>;
};

const ReservationsContext = createContext<ReservationsContextValue | null>(null);

export function ReservationsProvider({ children }: { children: ReactNode }) {
  const { token } = useAuth();
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [reservedSlotsByDate, setReservedSlotsByDate] = useState<Record<string, Set<string>>>({});
  const [loading, setLoading] = useState(false);

  const fetchMyReservations = useCallback(async () => {
    if (!token) {
      setReservations([]);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/reservations?mine=true', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        setReservations([]);
        return;
      }
      const data = await res.json();
      setReservations(data.reservations ?? []);
    } catch {
      setReservations([]);
    } finally {
      setLoading(false);
    }
  }, [token]);

  const fetchReservedSlotsForDate = useCallback(async (date: string) => {
    try {
      const res = await fetch(`/api/reservations?date=${encodeURIComponent(date)}`);
      if (!res.ok) return;
      const data = await res.json();
      const set = new Set<string>(data.reservedSlots ?? []);
      setReservedSlotsByDate((prev) => ({ ...prev, [date]: set }));
    } catch {
      // keep existing or empty
    }
  }, []);

  const getReservedSlotsForDate = useCallback(
    (date: string): Set<string> => {
      return reservedSlotsByDate[date] ?? new Set();
    },
    [reservedSlotsByDate]
  );

  const addReservation = useCallback(
    async (r: Omit<Reservation, 'id'>): Promise<{ success: boolean; conflict?: string }> => {
      if (!token) return { success: false, conflict: 'Please log in to book.' };
      try {
        const res = await fetch('/api/reservations', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            court: r.court,
            date: r.date,
            startHour: r.startHour,
            durationMins: r.durationMins,
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (res.status === 409) {
          return { success: false, conflict: data.error ?? 'That time is already reserved.' };
        }
        if (!res.ok) {
          return { success: false, conflict: data.error ?? 'Booking failed.' };
        }
        await fetchMyReservations();
        await fetchReservedSlotsForDate(r.date);
        return { success: true };
      } catch {
        return { success: false, conflict: 'Booking failed.' };
      }
    },
    [token, fetchMyReservations, fetchReservedSlotsForDate]
  );

  const removeReservation = useCallback(
    async (id: string) => {
      if (!token) return;
      try {
        const res = await fetch(`/api/reservations/${id}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const resToUpdate = reservations.find((r) => r.id === id);
          if (resToUpdate) {
            await fetchReservedSlotsForDate(resToUpdate.date);
          }
          await fetchMyReservations();
        }
      } catch {
        // ignore
      }
    },
    [token, reservations, fetchMyReservations, fetchReservedSlotsForDate]
  );

  useEffect(() => {
    fetchMyReservations();
  }, [fetchMyReservations]);

  const value = useMemo<ReservationsContextValue>(
    () => ({
      reservations,
      loading,
      addReservation,
      removeReservation,
      getReservedSlotsForDate,
      fetchReservedSlotsForDate,
    }),
    [
      reservations,
      loading,
      addReservation,
      removeReservation,
      getReservedSlotsForDate,
      fetchReservedSlotsForDate,
    ]
  );

  return (
    <ReservationsContext.Provider value={value}>
      {children}
    </ReservationsContext.Provider>
  );
}

export function useReservations(): ReservationsContextValue {
  const ctx = useContext(ReservationsContext);
  if (!ctx) throw new Error('useReservations must be used within ReservationsProvider');
  return ctx;
}

export { formatDate };

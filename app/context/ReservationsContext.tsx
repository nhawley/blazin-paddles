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

export type DurationMins = 30 | 60 | 90 | 120;

export type Reservation = {
  id: string;
  court: string;
  date: string; // YYYY-MM-DD
  startHour: number;
  durationMins: DurationMins;
};

const STORAGE_KEY = 'blazin-paddles-reservations';

function loadFromStorage(): Reservation[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Reservation[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveToStorage(reservations: Reservation[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reservations));
}

function formatDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function slotKey(court: string, date: string, hour: number): string {
  return `${court}-${date}-${hour}`;
}

function hoursForDuration(durationMins: DurationMins): number {
  return durationMins / 60;
}

type ReservationsContextValue = {
  reservations: Reservation[];
  addReservation: (r: Omit<Reservation, 'id'>) => { success: boolean; conflict?: string };
  removeReservation: (id: string) => void;
  getReservedSlotsForDate: (date: string) => Set<string>;
};

const ReservationsContext = createContext<ReservationsContextValue | null>(null);

export function ReservationsProvider({ children }: { children: ReactNode }) {
  const [reservations, setReservations] = useState<Reservation[]>([]);

  useEffect(() => {
    setReservations(loadFromStorage());
  }, []);

  const persist = useCallback((next: Reservation[]) => {
    setReservations(next);
    saveToStorage(next);
  }, []);

  const addReservation = useCallback(
    (r: Omit<Reservation, 'id'>): { success: boolean; conflict?: string } => {
      const existing = loadFromStorage();
      const slots = new Set<string>();
      for (const res of existing) {
        const hrs = hoursForDuration(res.durationMins);
        for (let h = 0; h < hrs; h++) {
          slots.add(slotKey(res.court, res.date, res.startHour + h));
        }
      }
      const hours = hoursForDuration(r.durationMins);
      for (let h = 0; h < hours; h++) {
        const key = slotKey(r.court, r.date, r.startHour + h);
        if (slots.has(key)) {
          return { success: false, conflict: 'That time is already reserved.' };
        }
        slots.add(key);
      }
      const id = `res-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
      const next = [...existing, { ...r, id }];
      persist(next);
      return { success: true };
    },
    [persist]
  );

  const removeReservation = useCallback(
    (id: string) => {
      const existing = loadFromStorage();
      persist(existing.filter((r) => r.id !== id));
    },
    [persist]
  );

  const getReservedSlotsForDate = useCallback(
    (date: string): Set<string> => {
      const set = new Set<string>();
      for (const res of reservations) {
        if (res.date !== date) continue;
        const hours = hoursForDuration(res.durationMins);
        for (let h = 0; h < hours; h++) {
          set.add(slotKey(res.court, res.date, res.startHour + h));
        }
      }
      return set;
    },
    [reservations]
  );

  const value = useMemo<ReservationsContextValue>(
    () => ({
      reservations,
      addReservation,
      removeReservation,
      getReservedSlotsForDate,
    }),
    [reservations, addReservation, removeReservation, getReservedSlotsForDate]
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

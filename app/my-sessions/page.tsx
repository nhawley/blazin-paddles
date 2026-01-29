'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navigation from '../components/Navigation';
import { useAuth } from '../context/AuthContext';
import { useReservations } from '../context/ReservationsContext';

function formatTimeRange(startHour: number, durationMins: number) {
  const endHour = startHour + durationMins / 60;
  const fmt = (h: number) => {
    const hour = h > 12 ? h - 12 : h === 0 ? 12 : h;
    const ampm = h >= 12 ? 'PM' : 'AM';
    return `${hour}:00 ${ampm}`;
  };
  return `${fmt(startHour)} - ${fmt(endHour)}`;
}

function formatDisplayDate(iso: string) {
  const d = new Date(iso + 'T12:00:00');
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric' });
}

export default function MySessions() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const { reservations, removeReservation } = useReservations();
  const creditsPerHalfHour = 1;
  const creditBudget = 10;
  const creditsUsed = reservations.reduce((sum, r) => sum + (r.durationMins / 30) * creditsPerHalfHour, 0);
  const creditsRemaining = Math.max(0, creditBudget - creditsUsed);
  const sorted = [...reservations].sort(
    (a, b) => a.date.localeCompare(b.date) || a.startHour - b.startHour
  );

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace('/login');
    }
  }, [user, authLoading, router]);

  if (authLoading || !user) {
    return (
      <>
        <Navigation />
        <main className="relative z-10 pt-28 md:pt-32 pb-16 px-5 flex justify-center items-center min-h-[40vh]">
          <p className="text-[#6e6e73]">Loading…</p>
        </main>
      </>
    );
  }

  return (
    <>
      <Navigation />
      <main className="relative z-10 pb-16 px-5 md:px-10 w-full flex flex-col items-center" style={{ paddingTop: '120px' }}>
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-center bg-gradient-to-r from-[#FF6B35] to-[#FFB347] bg-clip-text text-transparent" style={{ marginBottom: '20px' }}>
          My Sessions
        </h1>
        <p className="text-center text-[#6e6e73] text-base md:text-lg lg:text-xl" style={{ marginBottom: '50px' }}>
          View and manage your upcoming court reservations.
        </p>
        
        <div className="w-full max-w-[1000px] flex flex-col items-center">
          {/* Credit Summary - horizontal layout */}
          <div className="w-full flex flex-wrap justify-center gap-4 lg:gap-6" style={{ marginBottom: '50px' }}>
            <div className="bg-transparent rounded-[20px] p-6 lg:p-8 border border-[rgba(255,107,53,0.15)] min-w-[140px] lg:min-w-[180px] text-center">
              <div className="text-4xl lg:text-5xl font-bold mb-2 text-[#1d1d1f]">{creditBudget}</div>
              <div className="text-sm md:text-base lg:text-lg text-[#6e6e73]">Credit Budget</div>
            </div>
            
            <div className="bg-transparent rounded-[20px] p-6 lg:p-8 border border-[rgba(255,107,53,0.15)] min-w-[140px] lg:min-w-[180px] text-center">
              <div className="text-4xl lg:text-5xl font-bold mb-2 text-[#1d1d1f]">{creditsUsed}</div>
              <div className="text-sm md:text-base lg:text-lg text-[#6e6e73]">Credits Used</div>
            </div>
            
            <div className="bg-[rgba(255,107,53,0.08)] rounded-[20px] p-6 lg:p-8 border border-[rgba(255,107,53,0.2)] min-w-[140px] lg:min-w-[180px] text-center">
              <div className="text-4xl lg:text-5xl font-bold mb-2 text-[#FF6B35]">{creditsRemaining}</div>
              <div className="text-sm md:text-base lg:text-lg text-[#6e6e73]">Credits Remain</div>
            </div>
          </div>
          
          {/* Sessions list */}
          <div className="w-full flex flex-col items-center" style={{ marginBottom: '40px' }}>
            <p className="text-sm md:text-base lg:text-lg font-medium text-[#6e6e73] mb-6 text-center">Your upcoming sessions</p>
            
            {sorted.length === 0 ? (
              <div className="bg-transparent rounded-[20px] p-8 lg:p-12 border border-[rgba(255,107,53,0.15)] text-center text-[#6e6e73] max-w-[500px] w-full">
                <p className="text-lg md:text-xl lg:text-2xl mb-6">No upcoming sessions.</p>
                <Link
                  href="/book-court"
                  className="inline-block rounded-full bg-gradient-to-r from-[#FF6B35] to-[#FF8C5A] text-white font-semibold text-base lg:text-lg shadow-[0_8px_24px_rgba(255,107,53,0.3)] hover:shadow-[0_12px_32px_rgba(255,107,53,0.4)] hover:-translate-y-0.5 transition-all duration-300"
                  style={{ paddingLeft: '48px', paddingRight: '48px', paddingTop: '16px', paddingBottom: '16px', minWidth: '260px', textAlign: 'center' }}
                >
                  Book a Court / Bay
                </Link>
              </div>
            ) : (
              <div className="w-full max-w-[700px] space-y-4 lg:space-y-6">
                {sorted.map((session) => {
                  const credits = (session.durationMins / 30) * creditsPerHalfHour;
                  return (
                    <div
                      key={session.id}
                      className="bg-transparent rounded-[20px] p-6 lg:p-8 border border-[rgba(255,107,53,0.15)] transition-all duration-300 hover:border-[rgba(255,107,53,0.3)]"
                    >
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div className="flex-1">
                          <h3 className="text-lg lg:text-xl font-semibold mb-1 text-[#1d1d1f]">{formatDisplayDate(session.date)}</h3>
                          <p className="text-xl lg:text-2xl font-semibold text-[#FF6B35] mb-1">{session.court}</p>
                          <p className="text-sm md:text-base lg:text-lg text-[#6e6e73]">{formatTimeRange(session.startHour, session.durationMins)}</p>
                        </div>
                        <div className="flex items-center gap-4">
                          <div 
                            className="bg-gradient-to-br from-[#FF6B35] to-[#FFB347] text-white rounded-[16px] text-center"
                            style={{ paddingLeft: '24px', paddingRight: '24px', paddingTop: '16px', paddingBottom: '16px' }}
                          >
                            <div className="text-2xl lg:text-3xl font-bold">{credits}</div>
                            <div className="text-xs lg:text-sm">Credit{credits !== 1 ? 's' : ''}</div>
                          </div>
                          <button
                            onClick={() => removeReservation(session.id)}
                            className="rounded-full border-2 border-[#FF3B30] text-[#FF3B30] text-sm lg:text-base font-semibold hover:bg-[#FF3B30]/10 transition-all duration-300 whitespace-nowrap"
                            style={{ paddingLeft: '24px', paddingRight: '24px', paddingTop: '12px', paddingBottom: '12px' }}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
          
          {/* Book button at bottom */}
          {sorted.length > 0 && (
            <Link
              href="/book-court"
              className="inline-block text-center rounded-full bg-gradient-to-r from-[#FF6B35] to-[#FF8C5A] text-white font-semibold text-lg lg:text-xl shadow-[0_8px_24px_rgba(255,107,53,0.3)] hover:shadow-[0_12px_32px_rgba(255,107,53,0.4)] hover:-translate-y-1 transition-all duration-300"
              style={{ paddingLeft: '48px', paddingRight: '48px', paddingTop: '18px', paddingBottom: '18px', minWidth: '280px' }}
            >
              Book a Court / Bay
            </Link>
          )}
        </div>
      </main>
    </>
  );
}

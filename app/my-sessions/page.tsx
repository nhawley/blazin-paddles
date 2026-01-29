'use client';

import Link from 'next/link';
import Navigation from '../components/Navigation';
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
  const { reservations, removeReservation } = useReservations();
  const creditsPerHalfHour = 1;
  const creditBudget = 10;
  const creditsUsed = reservations.reduce((sum, r) => sum + (r.durationMins / 30) * creditsPerHalfHour, 0);
  const creditsRemaining = Math.max(0, creditBudget - creditsUsed);
  const sorted = [...reservations].sort(
    (a, b) => a.date.localeCompare(b.date) || a.startHour - b.startHour
  );

  return (
    <>
      <Navigation />
      <main className="relative z-10 pt-24 pb-16 px-5 md:px-10 max-w-[1200px] mx-auto">
        <h1 className="text-5xl font-semibold mb-12 text-center bg-gradient-to-r from-[#FF6B35] to-[#FFB347] bg-clip-text text-transparent">
          My Sessions
        </h1>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            {sorted.length === 0 ? (
              <div className="bg-white/80 backdrop-blur-[20px] rounded-[28px] p-12 border border-[rgba(255,107,53,0.1)] shadow-[0_8px_32px_rgba(255,107,53,0.08)] text-center text-[#6e6e73]">
                <p className="text-xl mb-4">No upcoming sessions.</p>
                <Link
                  href="/book-court"
                  className="inline-block px-8 py-4 rounded-full bg-gradient-to-r from-[#FF6B35] to-[#FF8C5A] text-white font-semibold shadow-[0_8px_24px_rgba(255,107,53,0.3)] hover:shadow-[0_12px_32px_rgba(255,107,53,0.4)] hover:-translate-y-0.5 transition-all duration-300"
                >
                  Book a Court / Bay
                </Link>
              </div>
            ) : (
              sorted.map((session) => {
                const credits = (session.durationMins / 30) * creditsPerHalfHour;
                return (
                  <div
                    key={session.id}
                    className="bg-white/80 backdrop-blur-[20px] rounded-[28px] p-8 border border-[rgba(255,107,53,0.1)] shadow-[0_8px_32px_rgba(255,107,53,0.08)] transition-all duration-400 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_16px_48px_rgba(255,107,53,0.15)] hover:border-[rgba(255,107,53,0.3)]"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1 bg-[#FFF5E6] p-6 rounded-[20px]">
                        <h3 className="text-xl font-semibold mb-2">{formatDisplayDate(session.date)}</h3>
                        <p className="text-2xl font-semibold text-[#FF6B35] mb-1">{session.court}</p>
                        <p className="text-[#6e6e73]">{formatTimeRange(session.startHour, session.durationMins)}</p>
                      </div>
                      <div className="ml-4 bg-gradient-to-br from-[#FF6B35] to-[#FFB347] text-white px-6 py-4 rounded-[20px] shadow-[0_4px_16px_rgba(255,107,53,0.3)] min-w-[120px] text-center">
                        <div className="text-3xl font-bold">{credits}</div>
                        <div className="text-sm">Credit{credits !== 1 ? 's' : ''}</div>
                      </div>
                    </div>
                    <button
                      onClick={() => removeReservation(session.id)}
                      className="w-full mt-4 px-4 py-2 rounded-full border-2 border-[#FF3B30] text-[#FF3B30] text-sm font-semibold hover:bg-[#FF3B30]/10 transition-all duration-300"
                    >
                      Cancel session
                    </button>
                  </div>
                );
              })
            )}
          </div>
          
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold mb-6">Credit Balance</h2>
            
            <div className="bg-white/80 backdrop-blur-[20px] rounded-[28px] p-8 border border-[rgba(255,107,53,0.1)] shadow-[0_8px_32px_rgba(255,107,53,0.08)]">
              <div className="text-center mb-6">
                <div className="text-5xl font-bold mb-2">{creditBudget}</div>
                <div className="text-lg text-[#6e6e73]">Credit Budget</div>
              </div>
            </div>
            
            <div className="bg-white/80 backdrop-blur-[20px] rounded-[28px] p-8 border border-[rgba(255,107,53,0.1)] shadow-[0_8px_32px_rgba(255,107,53,0.08)]">
              <div className="text-center mb-6">
                <div className="text-5xl font-bold mb-2">{creditsUsed}</div>
                <div className="text-lg text-[#6e6e73]">Credits Used</div>
              </div>
            </div>
            
            <div className="bg-[#FFF5E6] rounded-[28px] p-8 border border-[rgba(255,107,53,0.2)] shadow-[0_8px_32px_rgba(255,107,53,0.08)]">
              <div className="text-center mb-6">
                <div className="text-5xl font-bold mb-2">{creditsRemaining}</div>
                <div className="text-lg text-[#6e6e73]">Credits Remain</div>
              </div>
            </div>
            
            <Link
              href="/book-court"
              className="block w-full text-center px-8 py-6 rounded-full bg-gradient-to-r from-[#34C759] to-[#30D158] text-white font-semibold text-xl shadow-[0_8px_24px_rgba(52,199,89,0.3)] hover:shadow-[0_12px_32px_rgba(52,199,89,0.4)] hover:-translate-y-1 transition-all duration-300"
            >
              Book a Court / Bay
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}

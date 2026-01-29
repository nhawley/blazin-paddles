'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navigation from '../components/Navigation';
import { useAuth } from '../context/AuthContext';
import { useReservations, formatDate, type DurationMins } from '../context/ReservationsContext';

// Mock data for courts/bays
const courts = [
  { id: 1, name: 'Battery Bay' },
  { id: 2, name: 'Paddington Pickle Court' },
  { id: 3, name: 'Smash Central' },
  { id: 4, name: 'Dink Dynasty' },
];

// Generate time slots for a day (6 AM to 10 PM)
const generateTimeSlots = () => {
  const slots = [];
  for (let hour = 6; hour <= 22; hour++) {
    slots.push({
      time: `${hour > 12 ? hour - 12 : hour}:00 ${hour >= 12 ? 'PM' : 'AM'}`,
      hour: hour,
    });
  }
  return slots;
};

// Generate week days starting from today
const generateWeekDays = () => {
  const days = [];
  const today = new Date();
  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    days.push({
      dayName: date.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase(),
      date: date.getDate(),
      fullDate: date,
      isToday: i === 0,
    });
  }
  return days;
};

function slotKey(court: string, date: string, hour: number) {
  return `${court}-${date}-${hour}`;
}

export default function BookCourt() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const { addReservation, getReservedSlotsForDate, fetchReservedSlotsForDate } = useReservations();
  const [selectedDay, setSelectedDay] = useState(0);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<{ court: string; time: string; hour: number } | null>(null);
  const [durationMins, setDurationMins] = useState<DurationMins>(60);
  const [modalCourt, setModalCourt] = useState<string>('');
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  
  const weekDays = generateWeekDays();
  const timeSlots = generateTimeSlots();
  const selectedDate = formatDate(weekDays[selectedDay].fullDate);
  const reservedSlots = getReservedSlotsForDate(selectedDate);

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace('/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user) fetchReservedSlotsForDate(selectedDate);
  }, [selectedDate, fetchReservedSlotsForDate, user]);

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
  
  const handleSlotClick = (court: string, time: string, hour: number) => {
    const key = slotKey(court, selectedDate, hour);
    if (!reservedSlots.has(key)) {
      setSelectedSlot({ court, time, hour });
      setModalCourt(court);
      setDurationMins(60);
      setBookingError(null);
      setShowBookingModal(true);
    }
  };
  
  const hoursForDuration = (d: DurationMins) => d / 60;
  const endHour = selectedSlot ? selectedSlot.hour + hoursForDuration(durationMins) : 0;
  const wouldOverflow = selectedSlot ? endHour > 22 : false;
  
  const handleBooking = async () => {
    if (!selectedSlot || wouldOverflow) return;
    setBookingError(null);
    setSubmitting(true);
    const result = await addReservation({
      court: modalCourt,
      date: selectedDate,
      startHour: selectedSlot.hour,
      durationMins,
    });
    setSubmitting(false);
    if (result.success) {
      setShowBookingModal(false);
      setSelectedSlot(null);
    } else {
      setBookingError(result.conflict ?? 'Could not complete booking.');
    }
  };
  
  const selectedDayLabel = weekDays[selectedDay].fullDate.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <>
      <Navigation />
      <main className="relative z-10 pb-16 px-5 md:px-10 w-full flex flex-col items-center" style={{ paddingTop: '120px' }}>
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold mb-4 text-center bg-gradient-to-r from-[#FF6B35] to-[#FFB347] bg-clip-text text-transparent">
          Court / Bay Availability
        </h1>
        <p className="text-center text-[#6e6e73] text-base md:text-lg lg:text-xl mb-8">
          Choose a day, then pick a court and time.
        </p>
        
        {/* Day selector - clearly separate */}
        <div className="mb-8 w-full flex flex-col items-center">
          <p className="text-sm md:text-base lg:text-lg font-medium text-[#6e6e73] mb-3 text-center">Pick a day</p>
          <div className="flex flex-wrap justify-center gap-2 lg:gap-3">
            {weekDays.map((day, index) => (
              <button
                key={index}
                onClick={() => setSelectedDay(index)}
                className={`flex flex-col items-center justify-center min-w-[72px] lg:min-w-[90px] p-3 lg:p-4 rounded-[16px] transition-all duration-300 ${
                  selectedDay === index
                    ? 'bg-gradient-to-br from-[#FF6B35] to-[#FFB347] text-white shadow-[0_4px_16px_rgba(255,107,53,0.3)] scale-105'
                    : 'bg-white/80 border border-[rgba(255,107,53,0.2)] hover:bg-[rgba(255,107,53,0.08)] hover:border-[rgba(255,107,53,0.3)]'
                }`}
              >
                <span className="text-xs lg:text-sm font-medium uppercase text-[#6e6e73]">{day.dayName}</span>
                <span className={`text-xl lg:text-2xl font-semibold mt-0.5 ${day.isToday && selectedDay !== index ? 'text-[#FF6B35]' : ''}`}>
                  {day.date}
                </span>
              </button>
            ))}
          </div>
        </div>
        
        {/* Selected date - very clear */}
        <div className="bg-transparent py-4 px-6 text-center w-full" style={{ marginBottom: '40px' }}>
          <p className="text-sm md:text-base lg:text-lg font-medium text-[#6e6e73] mb-1">Booking for</p>
          <p className="text-xl md:text-2xl lg:text-3xl font-semibold text-[#1d1d1f]">{selectedDayLabel}</p>
        </div>
        
        {/* Courts & times - one table for the selected day only */}
        <div className="bg-transparent p-4 md:p-6 lg:p-8 mb-8 w-full flex flex-col items-center">
          <p className="text-sm md:text-base lg:text-lg font-medium text-[#6e6e73] mb-4 text-center">Click a slot to book</p>
          <div className="overflow-x-auto w-full flex justify-center">
            <div className="min-w-[700px] lg:min-w-[900px]">
              <div className="grid grid-cols-5 gap-2 lg:gap-3 mb-2">
                <div className="text-sm md:text-base lg:text-lg font-medium text-[#6e6e73] py-2">Time</div>
                {courts.map((court) => (
                  <div key={court.id} className="text-sm md:text-base lg:text-lg font-semibold text-center py-2 text-[#1d1d1f]">
                    {court.name}
                  </div>
                ))}
              </div>
              {timeSlots.map((slot) => (
                <div key={slot.hour} className="grid grid-cols-5 gap-2 lg:gap-3 mb-2 lg:mb-3">
                  <div className="flex items-center text-sm md:text-base lg:text-lg font-medium text-[#6e6e73] py-2">
                    {slot.time}
                  </div>
                  {courts.map((court) => {
                    const key = slotKey(court.name, selectedDate, slot.hour);
                    const isReserved = reservedSlots.has(key);
                    return (
                      <button
                        key={court.id}
                        onClick={() => !isReserved && handleSlotClick(court.name, slot.time, slot.hour)}
                        className={`p-3 lg:p-4 rounded-[12px] border-2 transition-all duration-300 text-sm md:text-base lg:text-lg ${
                          isReserved
                            ? 'bg-[#F5F5F7] text-[#6e6e73] border-transparent cursor-not-allowed'
                            : 'bg-white border-[rgba(255,107,53,0.15)] hover:border-[#FF6B35] hover:bg-[rgba(255,107,53,0.05)] cursor-pointer'
                        }`}
                        disabled={isReserved}
                      >
                        {isReserved ? 'Reserved' : 'Available'}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      
      {/* Booking Modal */}
      {showBookingModal && selectedSlot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(29,29,31,0.8)] backdrop-blur-[10px]">
          <div className="bg-white/95 backdrop-blur-[30px] rounded-[32px] max-w-[600px] w-full mx-4 shadow-[0_24px_64px_rgba(255,107,53,0.2)] animate-scale-in" style={{ padding: '48px' }}>
            <h2 className="text-3xl font-semibold text-center" style={{ marginBottom: '32px' }}>Book Your Court / Bay</h2>
            
            <div className="space-y-6" style={{ marginBottom: '32px' }}>
              <div>
                <label className="block text-sm font-medium text-[#6e6e73] mb-2">Start time</label>
                <div className="text-xl font-semibold text-[#1d1d1f]">{selectedSlot.time}</div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-[#6e6e73] mb-2">Length of Time</label>
                <select
                  value={durationMins}
                  onChange={(e) => setDurationMins(Number(e.target.value) as DurationMins)}
                  className="w-full p-4 rounded-[16px] border border-[rgba(0,0,0,0.1)] bg-white text-base focus:border-[#FF6B35] focus:outline-none focus:ring-2 focus:ring-[rgba(255,107,53,0.1)]"
                >
                  <option value={30}>30 mins</option>
                  <option value={60}>60 mins</option>
                  <option value={90}>90 mins</option>
                  <option value={120}>120 mins</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-[#6e6e73] mb-2">Court Selection</label>
                <select
                  value={modalCourt}
                  onChange={(e) => setModalCourt(e.target.value)}
                  className="w-full p-4 rounded-[16px] border border-[rgba(0,0,0,0.1)] bg-white text-base focus:border-[#FF6B35] focus:outline-none focus:ring-2 focus:ring-[rgba(255,107,53,0.1)]"
                >
                  {courts.map((c) => (
                    <option key={c.id} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>
              
              {bookingError && (
                <div className="p-4 rounded-[20px] bg-[#FF3B30]/10 text-[#FF3B30] text-sm font-medium">
                  {bookingError}
                </div>
              )}
              {wouldOverflow && (
                <div className="p-4 rounded-[20px] bg-amber-100 text-amber-800 text-sm font-medium">
                  This duration would extend past 10 PM. Choose a shorter length or earlier start.
                </div>
              )}
            </div>
            
            <div className="flex gap-4">
              <button
                onClick={() => setShowBookingModal(false)}
                className="flex-1 px-8 py-4 rounded-full border-2 border-[#FF6B35] text-[#FF6B35] font-semibold text-lg bg-transparent hover:bg-[rgba(255,107,53,0.1)] transition-all duration-300"
              >
                Cancel
              </button>
              <button
                onClick={handleBooking}
                disabled={wouldOverflow || submitting}
                className="flex-1 px-8 py-4 rounded-full bg-gradient-to-r from-[#FF6B35] to-[#FF8C5A] text-white font-semibold text-lg shadow-[0_8px_24px_rgba(255,107,53,0.3)] hover:shadow-[0_12px_32px_rgba(255,107,53,0.4)] hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none disabled:transform-none"
              >
                {submitting ? 'Booking…' : 'Complete Booking!'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

'use client';

import { useState } from 'react';
import Navigation from '../components/Navigation';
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
  const { addReservation, getReservedSlotsForDate } = useReservations();
  const [selectedDay, setSelectedDay] = useState(0);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<{ court: string; time: string; hour: number } | null>(null);
  const [durationMins, setDurationMins] = useState<DurationMins>(60);
  const [modalCourt, setModalCourt] = useState<string>('');
  const [bookingError, setBookingError] = useState<string | null>(null);
  
  const weekDays = generateWeekDays();
  const timeSlots = generateTimeSlots();
  const selectedDate = formatDate(weekDays[selectedDay].fullDate);
  const reservedSlots = getReservedSlotsForDate(selectedDate);
  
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
  
  const handleBooking = () => {
    if (!selectedSlot || wouldOverflow) return;
    setBookingError(null);
    const result = addReservation({
      court: modalCourt,
      date: selectedDate,
      startHour: selectedSlot.hour,
      durationMins,
    });
    if (result.success) {
      setShowBookingModal(false);
      setSelectedSlot(null);
    } else {
      setBookingError(result.conflict ?? 'Could not complete booking.');
    }
  };
  
  return (
    <>
      <Navigation />
      <main className="relative z-10 pt-24 pb-16 px-5 md:px-10 max-w-[1400px] mx-auto">
        <h1 className="text-5xl font-semibold mb-8 text-center bg-gradient-to-r from-[#FF6B35] to-[#FFB347] bg-clip-text text-transparent">
          Court / Bay Availability
        </h1>
        
        {/* Filter System */}
        <div className="bg-white/80 backdrop-blur-[20px] rounded-[28px] p-8 mb-8 border border-[rgba(255,107,53,0.1)] shadow-[0_8px_32px_rgba(255,107,53,0.08)]">
          <p className="text-center text-[#6e6e73] text-lg">
            Search for Court or Bay, Search for Week of the Year
          </p>
        </div>
        
        {/* Week Calendar */}
        <div className="bg-white rounded-[28px] p-8 mb-8 shadow-[0_8px_32px_rgba(255,107,53,0.08)]">
          <div className="grid grid-cols-7 gap-2 mb-6">
            {weekDays.map((day, index) => (
              <button
                key={index}
                onClick={() => setSelectedDay(index)}
                className={`flex flex-col items-center justify-center p-4 rounded-[16px] transition-all duration-300 ${
                  selectedDay === index
                    ? 'bg-gradient-to-br from-[#FF6B35] to-[#FFB347] text-white shadow-[0_4px_16px_rgba(255,107,53,0.3)] scale-105'
                    : 'hover:bg-[rgba(255,107,53,0.1)] hover:scale-105'
                }`}
              >
                <span className="text-sm font-medium mb-1">{day.dayName}</span>
                <span className={`text-2xl font-semibold ${day.isToday && selectedDay !== index ? 'text-[#FF6B35]' : ''}`}>
                  {day.date}
                </span>
              </button>
            ))}
          </div>
          
          {/* Time Grid */}
          <div className="overflow-x-auto">
            <div className="min-w-[800px]">
              {/* Header with court names */}
              <div className="grid grid-cols-5 gap-2 mb-2">
                <div className="text-sm font-medium text-[#6e6e73]">Time</div>
                {courts.map((court) => (
                  <div key={court.id} className="text-sm font-semibold text-center">
                    {court.name}
                  </div>
                ))}
              </div>
              
              {/* Time slots grid */}
              {timeSlots.map((slot) => (
                <div key={slot.hour} className="grid grid-cols-5 gap-2 mb-2">
                  <div className="flex items-center text-sm font-medium text-[#6e6e73]">
                    {slot.time}
                  </div>
                  {courts.map((court) => {
                    const key = slotKey(court.name, selectedDate, slot.hour);
                    const isReserved = reservedSlots.has(key);
                    
                    return (
                      <button
                        key={court.id}
                        onClick={() => !isReserved && handleSlotClick(court.name, slot.time, slot.hour)}
                        className={`p-4 rounded-[16px] border-2 transition-all duration-300 text-sm ${
                          isReserved
                            ? 'bg-[#F5F5F7] text-[#6e6e73] border-transparent cursor-not-allowed'
                            : 'bg-white/80 border-[rgba(255,107,53,0.1)] hover:border-[#FF6B35] hover:bg-[rgba(255,107,53,0.05)] cursor-pointer'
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
          
          <p className="text-center text-[#6e6e73] mt-6 text-sm">
            Click on any portion of the calendar to open the booking page.
          </p>
        </div>
      </main>
      
      {/* Booking Modal */}
      {showBookingModal && selectedSlot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(29,29,31,0.8)] backdrop-blur-[10px]">
          <div className="bg-white/95 backdrop-blur-[30px] rounded-[32px] p-12 max-w-[600px] w-full mx-4 shadow-[0_24px_64px_rgba(255,107,53,0.2)] animate-scale-in">
            <h2 className="text-3xl font-semibold mb-8 text-center">Book Your Court / Bay</h2>
            
            <div className="space-y-6 mb-8">
              <div className="bg-[#FFF5E6] p-6 rounded-[20px]">
                <label className="block text-sm font-medium text-[#6e6e73] mb-2">Start time</label>
                <div className="text-xl font-semibold">{selectedSlot.time}</div>
              </div>
              
              <div className="bg-[#FFF5E6] p-6 rounded-[20px]">
                <label className="block text-sm font-medium text-[#6e6e73] mb-2">Length of Time</label>
                <select
                  value={durationMins}
                  onChange={(e) => setDurationMins(Number(e.target.value) as DurationMins)}
                  className="w-full p-4 rounded-[20px] border-2 border-[rgba(255,107,53,0.2)] bg-white/80 backdrop-blur-[10px] text-base focus:border-[#FF6B35] focus:outline-none focus:ring-4 focus:ring-[rgba(255,107,53,0.1)]"
                >
                  <option value={30}>30 mins</option>
                  <option value={60}>60 mins</option>
                  <option value={90}>90 mins</option>
                  <option value={120}>120 mins</option>
                </select>
              </div>
              
              <div className="bg-[#FFF5E6] p-6 rounded-[20px]">
                <label className="block text-sm font-medium text-[#6e6e73] mb-2">Court Selection</label>
                <select
                  value={modalCourt}
                  onChange={(e) => setModalCourt(e.target.value)}
                  className="w-full p-4 rounded-[20px] border-2 border-[rgba(255,107,53,0.2)] bg-white/80 backdrop-blur-[10px] text-base focus:border-[#FF6B35] focus:outline-none focus:ring-4 focus:ring-[rgba(255,107,53,0.1)]"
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
                disabled={wouldOverflow}
                className="flex-1 px-8 py-4 rounded-full bg-gradient-to-r from-[#FF6B35] to-[#FF8C5A] text-white font-semibold text-lg shadow-[0_8px_24px_rgba(255,107,53,0.3)] hover:shadow-[0_12px_32px_rgba(255,107,53,0.4)] hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none disabled:transform-none"
              >
                Complete Booking!
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

'use client';

import { useState } from 'react';
import Navigation from '../components/Navigation';

// Mock data for courts
const courts = [
  { id: 1, name: 'Battery Bay' },
  { id: 2, name: 'Paddington Pickle Court' },
  { id: 3, name: 'Smash Central' },
  { id: 4, name: 'Dink Dynasty' },
];

// Mock blocked time slots
const mockBlockedSlots = [
  {
    id: 1,
    court: 'Battery Bay',
    date: 'September 20, 2025',
    time: '8:00 AM - 11:00 AM',
    reason: 'Maintenance',
  },
  {
    id: 2,
    court: 'Paddington Pickle Court',
    date: 'September 23, 2025',
    time: '2:00 PM - 3:00 PM',
    reason: 'Private Event',
  },
];

// Mock training events
const mockTrainingEvents = [
  {
    id: 1,
    name: 'Beginner Basics',
    date: 'September 27, 2025',
    time: '9:00 AM - 10:30 AM',
    court: 'Smash Central',
    maxParticipants: 8,
    enrolled: 5,
    credits: 1.5,
  },
  {
    id: 2,
    name: 'Advanced Techniques',
    date: 'September 28, 2025',
    time: '5:00 PM - 7:00 PM',
    court: 'Dink Dynasty',
    maxParticipants: 6,
    enrolled: 4,
    credits: 2,
  },
];

export default function Admin() {
  const [showBlockModal, setShowBlockModal] = useState(false);
  const [showTrainingModal, setShowTrainingModal] = useState(false);
  
  return (
    <>
      <Navigation />
      <main className="relative z-10 pt-24 pb-16 px-5 md:px-10 max-w-[1400px] mx-auto">
        <h1 className="text-5xl font-semibold mb-4 text-center bg-gradient-to-r from-[#FF6B35] to-[#FFB347] bg-clip-text text-transparent">
          Blazin&apos; Saddles
        </h1>
        <p className="text-center text-[#6e6e73] text-xl mb-12">Admin Management Dashboard</p>
        
        {/* Action Buttons */}
        <div className="flex gap-4 justify-center mb-12">
          <button
            onClick={() => setShowBlockModal(true)}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-[#FF6B35] to-[#FF8C5A] text-white font-semibold text-lg shadow-[0_8px_24px_rgba(255,107,53,0.3)] hover:shadow-[0_12px_32px_rgba(255,107,53,0.4)] hover:-translate-y-1 transition-all duration-300"
          >
            + Block Time Slot
          </button>
          <button
            onClick={() => setShowTrainingModal(true)}
            className="px-8 py-4 rounded-full bg-[rgba(255,107,53,0.1)] backdrop-blur-[10px] text-[#FF6B35] border-2 border-[rgba(255,107,53,0.3)] font-semibold text-lg hover:bg-[rgba(255,107,53,0.15)] hover:border-[rgba(255,107,53,0.5)] transition-all duration-300"
          >
            + Create Training Event
          </button>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Blocked Time Slots */}
          <div>
            <h2 className="text-3xl font-semibold mb-6">Blocked Time Slots</h2>
            <div className="space-y-4">
              {mockBlockedSlots.map((slot) => (
                <div
                  key={slot.id}
                  className="bg-white/80 backdrop-blur-[20px] rounded-[28px] p-6 border border-[rgba(255,107,53,0.1)] shadow-[0_8px_32px_rgba(255,107,53,0.08)] transition-all duration-400 hover:-translate-y-2 hover:shadow-[0_16px_48px_rgba(255,107,53,0.15)]"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-xl font-semibold text-[#FF6B35]">{slot.court}</h3>
                      <p className="text-[#6e6e73] text-sm mt-1">{slot.date}</p>
                      <p className="text-[#6e6e73] text-sm">{slot.time}</p>
                    </div>
                    <span className="px-4 py-2 rounded-full bg-[#FF3B30]/10 text-[#FF3B30] text-sm font-medium">
                      {slot.reason}
                    </span>
                  </div>
                  <button className="w-full mt-4 px-4 py-2 rounded-full border-2 border-[#FF3B30] text-[#FF3B30] text-sm font-semibold hover:bg-[#FF3B30]/10 transition-all duration-300">
                    Remove Block
                  </button>
                </div>
              ))}
            </div>
          </div>
          
          {/* Training Events */}
          <div>
            <h2 className="text-3xl font-semibold mb-6">Group Training Events</h2>
            <div className="space-y-4">
              {mockTrainingEvents.map((event) => (
                <div
                  key={event.id}
                  className="bg-white/80 backdrop-blur-[20px] rounded-[28px] p-6 border border-[rgba(255,107,53,0.1)] shadow-[0_8px_32px_rgba(255,107,53,0.08)] transition-all duration-400 hover:-translate-y-2 hover:shadow-[0_16px_48px_rgba(255,107,53,0.15)]"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-1">{event.name}</h3>
                      <p className="text-[#6e6e73] text-sm">{event.date}</p>
                      <p className="text-[#6e6e73] text-sm">{event.time}</p>
                      <p className="text-[#6e6e73] text-sm mt-2">Court: <span className="text-[#FF6B35] font-medium">{event.court}</span></p>
                    </div>
                    <div className="ml-4 bg-gradient-to-br from-[#FF6B35] to-[#FFB347] text-white px-4 py-3 rounded-[16px] text-center min-w-[80px]">
                      <div className="text-2xl font-bold">{event.credits}</div>
                      <div className="text-xs">Credits</div>
                    </div>
                  </div>
                  
                  <div className="bg-[#FFF5E6] rounded-[16px] p-4 mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-[#6e6e73]">Enrollment</span>
                      <span className="text-sm font-semibold">{event.enrolled} / {event.maxParticipants}</span>
                    </div>
                    <div className="w-full bg-white rounded-full h-2 overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-[#FF6B35] to-[#FFB347] h-full rounded-full transition-all duration-500"
                        style={{ width: `${(event.enrolled / event.maxParticipants) * 100}%` }}
                      />
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <button className="flex-1 px-4 py-2 rounded-full border-2 border-[#FF6B35] text-[#FF6B35] text-sm font-semibold hover:bg-[rgba(255,107,53,0.1)] transition-all duration-300">
                      Edit
                    </button>
                    <button className="flex-1 px-4 py-2 rounded-full border-2 border-[#FF3B30] text-[#FF3B30] text-sm font-semibold hover:bg-[#FF3B30]/10 transition-all duration-300">
                      Cancel Event
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      
      {/* Block Time Modal */}
      {showBlockModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(29,29,31,0.8)] backdrop-blur-[10px]">
          <div className="bg-white/95 backdrop-blur-[30px] rounded-[32px] p-12 max-w-[600px] w-full mx-4 shadow-[0_24px_64px_rgba(255,107,53,0.2)]">
            <h2 className="text-3xl font-semibold mb-8 text-center">Block Time Slot</h2>
            
            <div className="space-y-6 mb-8">
              <div>
                <label className="block text-sm font-medium text-[#6e6e73] mb-2">Court / Bay</label>
                <select className="w-full p-4 rounded-[20px] border-2 border-[rgba(255,107,53,0.2)] bg-white/80 backdrop-blur-[10px] text-base focus:border-[#FF6B35] focus:outline-none focus:ring-4 focus:ring-[rgba(255,107,53,0.1)]">
                  {courts.map(c => (
                    <option key={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-[#6e6e73] mb-2">Date</label>
                <input 
                  type="date" 
                  className="w-full p-4 rounded-[20px] border-2 border-[rgba(255,107,53,0.2)] bg-white/80 backdrop-blur-[10px] text-base focus:border-[#FF6B35] focus:outline-none focus:ring-4 focus:ring-[rgba(255,107,53,0.1)]"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#6e6e73] mb-2">Start Time</label>
                  <input 
                    type="time" 
                    className="w-full p-4 rounded-[20px] border-2 border-[rgba(255,107,53,0.2)] bg-white/80 backdrop-blur-[10px] text-base focus:border-[#FF6B35] focus:outline-none focus:ring-4 focus:ring-[rgba(255,107,53,0.1)]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#6e6e73] mb-2">End Time</label>
                  <input 
                    type="time" 
                    className="w-full p-4 rounded-[20px] border-2 border-[rgba(255,107,53,0.2)] bg-white/80 backdrop-blur-[10px] text-base focus:border-[#FF6B35] focus:outline-none focus:ring-4 focus:ring-[rgba(255,107,53,0.1)]"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-[#6e6e73] mb-2">Reason</label>
                <input 
                  type="text" 
                  placeholder="Maintenance, Private Event, etc."
                  className="w-full p-4 rounded-[20px] border-2 border-[rgba(255,107,53,0.2)] bg-white/80 backdrop-blur-[10px] text-base focus:border-[#FF6B35] focus:outline-none focus:ring-4 focus:ring-[rgba(255,107,53,0.1)]"
                />
              </div>
            </div>
            
            <div className="flex gap-4">
              <button
                onClick={() => setShowBlockModal(false)}
                className="flex-1 px-8 py-4 rounded-full border-2 border-[#FF6B35] text-[#FF6B35] font-semibold text-lg bg-transparent hover:bg-[rgba(255,107,53,0.1)] transition-all duration-300"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  alert('Time slot blocked!');
                  setShowBlockModal(false);
                }}
                className="flex-1 px-8 py-4 rounded-full bg-gradient-to-r from-[#FF6B35] to-[#FF8C5A] text-white font-semibold text-lg shadow-[0_8px_24px_rgba(255,107,53,0.3)] hover:shadow-[0_12px_32px_rgba(255,107,53,0.4)] hover:-translate-y-0.5 transition-all duration-300"
              >
                Block Slot
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Create Training Event Modal */}
      {showTrainingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(29,29,31,0.8)] backdrop-blur-[10px]">
          <div className="bg-white/95 backdrop-blur-[30px] rounded-[32px] p-12 max-w-[600px] w-full mx-4 shadow-[0_24px_64px_rgba(255,107,53,0.2)]">
            <h2 className="text-3xl font-semibold mb-8 text-center">Create Training Event</h2>
            
            <div className="space-y-6 mb-8">
              <div>
                <label className="block text-sm font-medium text-[#6e6e73] mb-2">Event Name</label>
                <input 
                  type="text" 
                  placeholder="e.g., Beginner Basics, Advanced Drills"
                  className="w-full p-4 rounded-[20px] border-2 border-[rgba(255,107,53,0.2)] bg-white/80 backdrop-blur-[10px] text-base focus:border-[#FF6B35] focus:outline-none focus:ring-4 focus:ring-[rgba(255,107,53,0.1)]"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-[#6e6e73] mb-2">Court / Bay</label>
                <select className="w-full p-4 rounded-[20px] border-2 border-[rgba(255,107,53,0.2)] bg-white/80 backdrop-blur-[10px] text-base focus:border-[#FF6B35] focus:outline-none focus:ring-4 focus:ring-[rgba(255,107,53,0.1)]">
                  {courts.map(c => (
                    <option key={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-[#6e6e73] mb-2">Date</label>
                <input 
                  type="date" 
                  className="w-full p-4 rounded-[20px] border-2 border-[rgba(255,107,53,0.2)] bg-white/80 backdrop-blur-[10px] text-base focus:border-[#FF6B35] focus:outline-none focus:ring-4 focus:ring-[rgba(255,107,53,0.1)]"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#6e6e73] mb-2">Start Time</label>
                  <input 
                    type="time" 
                    className="w-full p-4 rounded-[20px] border-2 border-[rgba(255,107,53,0.2)] bg-white/80 backdrop-blur-[10px] text-base focus:border-[#FF6B35] focus:outline-none focus:ring-4 focus:ring-[rgba(255,107,53,0.1)]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#6e6e73] mb-2">End Time</label>
                  <input 
                    type="time" 
                    className="w-full p-4 rounded-[20px] border-2 border-[rgba(255,107,53,0.2)] bg-white/80 backdrop-blur-[10px] text-base focus:border-[#FF6B35] focus:outline-none focus:ring-4 focus:ring-[rgba(255,107,53,0.1)]"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#6e6e73] mb-2">Max Participants</label>
                  <input 
                    type="number" 
                    placeholder="8"
                    className="w-full p-4 rounded-[20px] border-2 border-[rgba(255,107,53,0.2)] bg-white/80 backdrop-blur-[10px] text-base focus:border-[#FF6B35] focus:outline-none focus:ring-4 focus:ring-[rgba(255,107,53,0.1)]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#6e6e73] mb-2">Credits Required</label>
                  <input 
                    type="number" 
                    step="0.5"
                    placeholder="1.5"
                    className="w-full p-4 rounded-[20px] border-2 border-[rgba(255,107,53,0.2)] bg-white/80 backdrop-blur-[10px] text-base focus:border-[#FF6B35] focus:outline-none focus:ring-4 focus:ring-[rgba(255,107,53,0.1)]"
                  />
                </div>
              </div>
            </div>
            
            <div className="flex gap-4">
              <button
                onClick={() => setShowTrainingModal(false)}
                className="flex-1 px-8 py-4 rounded-full border-2 border-[#FF6B35] text-[#FF6B35] font-semibold text-lg bg-transparent hover:bg-[rgba(255,107,53,0.1)] transition-all duration-300"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  alert('Training event created!');
                  setShowTrainingModal(false);
                }}
                className="flex-1 px-8 py-4 rounded-full bg-gradient-to-r from-[#FF6B35] to-[#FF8C5A] text-white font-semibold text-lg shadow-[0_8px_24px_rgba(255,107,53,0.3)] hover:shadow-[0_12px_32px_rgba(255,107,53,0.4)] hover:-translate-y-0.5 transition-all duration-300"
              >
                Create Event
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

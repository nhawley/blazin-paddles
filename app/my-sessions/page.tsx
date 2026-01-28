'use client';

import Navigation from '../components/Navigation';

// Mock session data
const mockSessions = [
  {
    id: 1,
    date: 'September 20, 2025',
    location: 'Battery Bay',
    time: '10:00 AM - 10:30 PM',
    credits: 1,
  },
  {
    id: 2,
    date: 'September 23, 2025',
    location: 'Paddington Pickle Court',
    time: '11:30 AM - 12:30 PM',
    credits: 2.5,
  },
  {
    id: 3,
    date: 'September 25, 2025',
    location: 'Smash Central',
    time: '6:00 PM - 7:00 PM',
    credits: 2,
  },
];

const creditBudget = 10;
const creditsUsed = mockSessions.reduce((sum, session) => sum + session.credits, 0);
const creditsRemaining = creditBudget - creditsUsed;

export default function MySessions() {
  return (
    <>
      <Navigation />
      <main className="relative z-10 pt-24 pb-16 px-5 md:px-10 max-w-[1200px] mx-auto">
        <h1 className="text-5xl font-semibold mb-12 text-center bg-gradient-to-r from-[#FF6B35] to-[#FFB347] bg-clip-text text-transparent">
          My Sessions
        </h1>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Sessions List */}
          <div className="space-y-6">
            {mockSessions.map((session) => (
              <div
                key={session.id}
                className="bg-white/80 backdrop-blur-[20px] rounded-[28px] p-8 border border-[rgba(255,107,53,0.1)] shadow-[0_8px_32px_rgba(255,107,53,0.08)] transition-all duration-400 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_16px_48px_rgba(255,107,53,0.15)] hover:border-[rgba(255,107,53,0.3)]"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1 bg-[#FFF5E6] p-6 rounded-[20px]">
                    <h3 className="text-xl font-semibold mb-2">{session.date}</h3>
                    <p className="text-2xl font-semibold text-[#FF6B35] mb-1">{session.location}</p>
                    <p className="text-[#6e6e73]">{session.time}</p>
                  </div>
                  <div className="ml-4 bg-gradient-to-br from-[#FF6B35] to-[#FFB347] text-white px-6 py-4 rounded-[20px] shadow-[0_4px_16px_rgba(255,107,53,0.3)] min-w-[120px] text-center">
                    <div className="text-3xl font-bold">{session.credits}</div>
                    <div className="text-sm">Credit{session.credits !== 1 ? 's' : ''}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Credit Balance */}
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
            
            <button className="w-full px-8 py-6 rounded-full bg-gradient-to-r from-[#34C759] to-[#30D158] text-white font-semibold text-xl shadow-[0_8px_24px_rgba(52,199,89,0.3)] hover:shadow-[0_12px_32px_rgba(52,199,89,0.4)] hover:-translate-y-1 transition-all duration-300">
              Book a Court / Bay
            </button>
          </div>
        </div>
      </main>
    </>
  );
}

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '../context/AuthContext';

export default function Navigation() {
  const pathname = usePathname();
  const { user, loading, logout } = useAuth();
  
  const isActive = (path: string) => pathname === path;
  
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-[20px] border-b border-[rgba(255,107,53,0.1)]">
      <div className="w-full flex items-center justify-between gap-3" style={{ paddingLeft: '24px', paddingRight: '24px', paddingTop: '20px', paddingBottom: '20px' }}>
        {/* Left side: Logo + nav links */}
        <div className="flex items-center gap-4 lg:gap-6">
          <Link href="/" className="text-2xl md:text-3xl lg:text-4xl font-semibold shrink-0">
            <span className="bg-gradient-to-r from-[#FF6B35] to-[#FFB347] bg-clip-text text-transparent">
              Blazin&apos; Paddles
            </span>
          </Link>
          
          {!loading && user && (
            <div className="flex items-center gap-2 md:gap-3">
              <Link
                href="/book-court"
                className={`rounded-full font-semibold text-sm md:text-base lg:text-lg transition-all duration-300 whitespace-nowrap text-center ${
                  isActive('/book-court')
                    ? 'bg-gradient-to-r from-[#FF6B35] to-[#FF8C5A] text-white shadow-[0_8px_24px_rgba(255,107,53,0.3)]'
                    : 'bg-[rgba(255,107,53,0.1)] text-[#FF6B35] hover:bg-[rgba(255,107,53,0.15)]'
                }`}
                style={{ paddingLeft: '32px', paddingRight: '32px', paddingTop: '12px', paddingBottom: '12px', minWidth: '160px' }}
              >
                Book a Court
              </Link>
              <Link
                href="/my-sessions"
                className={`rounded-full font-semibold text-sm md:text-base lg:text-lg transition-all duration-300 whitespace-nowrap text-center ${
                  isActive('/my-sessions')
                    ? 'bg-gradient-to-r from-[#FF6B35] to-[#FF8C5A] text-white shadow-[0_8px_24px_rgba(255,107,53,0.3)]'
                    : 'bg-[rgba(255,107,53,0.1)] text-[#FF6B35] hover:bg-[rgba(255,107,53,0.15)]'
                }`}
                style={{ paddingLeft: '32px', paddingRight: '32px', paddingTop: '12px', paddingBottom: '12px', minWidth: '160px' }}
              >
                My Sessions
              </Link>
            </div>
          )}
        </div>
        
        {/* Right side: User info / Auth buttons */}
        <div className="flex items-center gap-2 md:gap-3 lg:gap-4">
          {!loading && user && (
            <>
              <span className="hidden md:inline text-[#6e6e73] text-xs md:text-sm lg:text-base px-2 truncate max-w-[120px] lg:max-w-[200px]" title={user.email}>
                {user.email}
              </span>
              <button
                type="button"
                onClick={logout}
                className="rounded-full border-2 border-[rgba(255,107,53,0.3)] text-[#FF6B35] text-xs md:text-sm lg:text-base font-semibold hover:bg-[rgba(255,107,53,0.1)] transition-all duration-300 whitespace-nowrap text-center"
                style={{ paddingLeft: '28px', paddingRight: '28px', paddingTop: '12px', paddingBottom: '12px', minWidth: '120px' }}
              >
                Log out
              </button>
            </>
          )}
          {!loading && !user && (
            <>
              <Link
                href="/login"
                className={`px-8 md:px-10 lg:px-12 py-2.5 md:py-3 lg:py-3.5 rounded-full font-semibold text-sm md:text-base lg:text-lg transition-all duration-300 whitespace-nowrap min-w-[100px] lg:min-w-[120px] text-center ${
                  isActive('/login')
                    ? 'bg-gradient-to-r from-[#FF6B35] to-[#FF8C5A] text-white shadow-[0_8px_24px_rgba(255,107,53,0.3)]'
                    : 'bg-[rgba(255,107,53,0.1)] text-[#FF6B35] hover:bg-[rgba(255,107,53,0.15)]'
                }`}
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className={`px-8 md:px-10 lg:px-12 py-2.5 md:py-3 lg:py-3.5 rounded-full font-semibold text-sm md:text-base lg:text-lg transition-all duration-300 whitespace-nowrap min-w-[100px] lg:min-w-[120px] text-center ${
                  isActive('/signup')
                    ? 'bg-gradient-to-r from-[#FF6B35] to-[#FF8C5A] text-white shadow-[0_8px_24px_rgba(255,107,53,0.3)]'
                    : 'bg-[rgba(255,107,53,0.1)] text-[#FF6B35] hover:bg-[rgba(255,107,53,0.15)]'
                }`}
              >
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

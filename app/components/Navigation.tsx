'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();
  
  const isActive = (path: string) => pathname === path;
  
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-[20px] border-b border-[rgba(255,107,53,0.1)]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-10 py-5 flex items-center justify-between">
        <Link href="/" className="text-2xl font-semibold">
          <span className="bg-gradient-to-r from-[#FF6B35] to-[#FFB347] bg-clip-text text-transparent">
            Blazin&apos; Paddles
          </span>
        </Link>
        
        <div className="flex gap-3">
          <Link
            href="/book-court"
            className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
              isActive('/book-court')
                ? 'bg-gradient-to-r from-[#FF6B35] to-[#FF8C5A] text-white shadow-[0_8px_24px_rgba(255,107,53,0.3)]'
                : 'bg-[rgba(255,107,53,0.1)] text-[#FF6B35] hover:bg-[rgba(255,107,53,0.15)]'
            }`}
          >
            Book a Court
          </Link>
          
          <Link
            href="/my-sessions"
            className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
              isActive('/my-sessions')
                ? 'bg-gradient-to-r from-[#FF6B35] to-[#FF8C5A] text-white shadow-[0_8px_24px_rgba(255,107,53,0.3)]'
                : 'bg-[rgba(255,107,53,0.1)] text-[#FF6B35] hover:bg-[rgba(255,107,53,0.15)]'
            }`}
          >
            My Sessions
          </Link>
        </div>
      </div>
    </nav>
  );
}

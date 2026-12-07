import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Mail, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 h-16 w-full border-b border-[#E4EDF9] bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#home"
          className="font-display text-base font-bold tracking-tight text-slate-900 transition-colors hover:text-[#1D74F5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D74F5] whitespace-nowrap shrink-0"
        >
          {PERSONAL_INFO.displayName}
        </a>

        {/* Zone 2: Clean single-line navigation links with animated active underline */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.filter((item) => item.href !== '#contact').map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-1 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D74F5] whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#1D74F5]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    aria-hidden="true"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#1D74F5]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (desktop) + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.a
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.15 }}
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 rounded-full bg-[#1D74F5] px-4 py-2 text-sm font-medium text-white shadow-[0_6px_18px_-6px_rgba(29,116,245,0.55)] transition-colors duration-150 hover:bg-[#1565D8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D74F5] whitespace-nowrap shrink-0"
          >
            <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Contact Me</span>
          </motion.a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DCE7F7] bg-[#F6F9FE] text-slate-700 transition-colors hover:bg-[#EAF2FF] hover:text-[#1D74F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D74F5] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="border-b border-[#E4EDF9] bg-white px-6 pb-6 pt-3 shadow-[0_14px_30px_-10px_rgba(15,23,42,0.08)] md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.href.slice(1);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex min-h-[44px] items-center rounded-xl px-3.5 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#EAF2FF] text-[#1D74F5]'
                        : 'text-slate-600 hover:bg-[#F4F8FF] hover:text-slate-900'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

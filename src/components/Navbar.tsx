import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { RollingButton, VERITY_EASE } from './MotionPrimitives';
import { PageRoute } from '../data/verityData';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

function isDarkColor(rgb: string): boolean | null {
  const match = rgb.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
  if (!match) return null;
  const alpha = match[4] !== undefined ? parseFloat(match[4]) : 1;
  if (alpha < 0.25) return null;
  const r = parseInt(match[1], 10);
  const g = parseInt(match[2], 10);
  const b = parseInt(match[3], 10);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.5;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [onDarkBg, setOnDarkBg] = useState(
    currentPage === 'home' ||
      currentPage === 'ritvam' ||
      currentPage === 'sutra' ||
      currentPage === 'partners'
  );

  useEffect(() => {
    const detectBackdrop = () => {
      if (typeof document === 'undefined') return;
      const x = Math.round(window.innerWidth / 2);
      const y = 44;
      const stack = document.elementsFromPoint(x, y);
      for (const el of stack) {
        if (el.closest('header')) continue;
        const bg = window.getComputedStyle(el).backgroundColor;
        const dark = isDarkColor(bg);
        if (dark !== null) {
          setOnDarkBg(dark);
          return;
        }
      }
      setOnDarkBg(
        (currentPage === 'home' ||
          currentPage === 'ritvam' ||
          currentPage === 'sutra' ||
          currentPage === 'partners') &&
          window.scrollY < 400
      );
    };

    detectBackdrop();
    const timer = window.setTimeout(detectBackdrop, 240);
    window.addEventListener('scroll', detectBackdrop, { passive: true });
    window.addEventListener('resize', detectBackdrop, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', detectBackdrop);
      window.removeEventListener('resize', detectBackdrop);
    };
  }, [currentPage]);

  const handleLinkClick = (page: PageRoute, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header className="fixed top-3 sm:top-4 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none">
      <div
        className={`pointer-events-auto mx-auto flex h-14 sm:h-[60px] max-w-[1160px] items-center justify-between gap-6 px-4 sm:px-6 rounded-full border transition-colors duration-200 ${
          onDarkBg
            ? 'liquid-glass-dark border-white/25 text-white'
            : 'liquid-glass-light border-black/15 text-black'
        }`}
      >
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className={`inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 rounded-md transition-colors ${
            onDarkBg
              ? 'text-white focus-visible:outline-white'
              : 'text-black focus-visible:outline-black'
          }`}
        >
          <span className="font-display text-lg font-semibold tracking-tight">Clarity2Cloud</span>
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary"
          className={`hidden md:flex items-center gap-7 text-sm font-medium transition-colors ${
            onDarkBg ? 'text-zinc-300' : 'text-zinc-600'
          }`}
        >
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => handleLinkClick('home')}
            className={`relative transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 ${
              currentPage === 'home'
                ? onDarkBg
                  ? 'text-white'
                  : 'text-black'
                : onDarkBg
                  ? 'hover:text-white'
                  : 'hover:text-black'
            }`}
          >
            Home
            {currentPage === 'home' && (
              <motion.span
                layoutId="nav-active-underline"
                className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full ${
                  onDarkBg ? 'bg-white' : 'bg-black'
                }`}
              />
            )}
          </motion.button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => handleLinkClick('home', 'about')}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 ${
              onDarkBg ? 'hover:text-white' : 'hover:text-black'
            }`}
          >
            About
          </motion.button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => handleLinkClick('home', 'services')}
            className={`${
              onDarkBg ? 'hover:text-white' : 'hover:text-black'
            } transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1`}
          >
            Services
          </motion.button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => handleLinkClick('partners')}
            className={`relative transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 ${
              currentPage === 'partners'
                ? onDarkBg
                  ? 'text-white'
                  : 'text-black'
                : onDarkBg
                  ? 'hover:text-white'
                  : 'hover:text-black'
            }`}
          >
            Partners
            {currentPage === 'partners' && (
              <motion.span
                layoutId="nav-active-underline"
                className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full ${
                  onDarkBg ? 'bg-white' : 'bg-black'
                }`}
              />
            )}
          </motion.button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => handleLinkClick('home', 'insights')}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 ${
              onDarkBg ? 'hover:text-white' : 'hover:text-black'
            }`}
          >
            Insights
          </motion.button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden md:block">
            <RollingButton
              variant={onDarkBg ? 'inverse' : 'primary'}
              onClick={() => handleLinkClick('brief')}
            >
              Book a consultation
            </RollingButton>
          </div>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border transition-colors cursor-pointer ${
              onDarkBg
                ? 'border-white/25 bg-white/10 text-white hover:border-white/50'
                : 'border-black/15 bg-black/5 text-black hover:border-black/35'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: VERITY_EASE }}
            className={`md:hidden pointer-events-auto mt-2.5 mx-auto max-w-[1160px] rounded-3xl border px-5 py-5 ${
              onDarkBg
                ? 'liquid-glass-dark bg-black/70 border-white/25 text-white'
                : 'liquid-glass-light bg-white/75 border-black/15 text-black'
            }`}
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {[
                { label: 'Home', page: 'home' as PageRoute, section: undefined },
                { label: 'About', page: 'home' as PageRoute, section: 'about' },
                { label: 'Services', page: 'home' as PageRoute, section: 'services' },
                { label: 'Partners', page: 'partners' as PageRoute, section: undefined },
                { label: 'Insights', page: 'home' as PageRoute, section: 'insights' },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleLinkClick(item.page, item.section)}
                  className={`w-full text-left px-3 py-3 text-base font-medium rounded-xl transition-colors cursor-pointer ${
                    onDarkBg
                      ? 'text-zinc-200 hover:text-white hover:bg-white/10'
                      : 'text-zinc-700 hover:text-black hover:bg-black/5'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div
                className={`pt-3 mt-2 border-t ${
                  onDarkBg ? 'border-white/15' : 'border-black/10'
                }`}
              >
                <RollingButton
                  variant={onDarkBg ? 'inverse' : 'primary'}
                  className="w-full"
                  onClick={() => handleLinkClick('brief')}
                >
                  Book a consultation
                </RollingButton>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

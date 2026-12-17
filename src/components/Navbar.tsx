import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { RollingButton, VERITY_EASE } from './MotionPrimitives';
import { PageRoute } from '../data/verityData';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const SERVICES_MENU_ITEMS: { label: string; page: PageRoute }[] = [
  { label: 'All Services', page: 'services' },
  { label: 'Sovereign Intelligence', page: 'services/sovereign-intelligence' },
  { label: 'Elastic Infrastructure', page: 'services/elastic-infrastructure' },
  { label: 'Defensive AI', page: 'services/defensive-ai' },
  { label: 'AI-First DevOps', page: 'services/ai-first-devops' },
];

const DARK_HERO_PAGES: PageRoute[] = [
  'home',
  'ritvam',
  'sutra',
  'partners',
  'case-studies',
  'insight',
  'about',
  'services/sovereign-intelligence',
  'services/elastic-infrastructure',
  'services/defensive-ai',
  'services/ai-first-devops',
];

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
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const servicesDropdownRef = useRef<HTMLDivElement>(null);
  const isServicesActive = currentPage === 'services' || currentPage.startsWith('services/');
  const [onDarkBg, setOnDarkBg] = useState(DARK_HERO_PAGES.includes(currentPage));

  useEffect(() => {
    let rafId = 0;

    const detectBackdrop = () => {
      rafId = 0;
      if (typeof document === 'undefined') return;
      const x = Math.round(window.innerWidth / 2);
      const y = 44;
      const stack = document.elementsFromPoint(x, y);
      for (const el of stack) {
        if (el.closest('header')) continue;
        const bg = window.getComputedStyle(el).backgroundColor;
        const dark = isDarkColor(bg);
        if (dark !== null) {
          setOnDarkBg((prev) => (prev === dark ? prev : dark));
          return;
        }
      }
      const fallbackDark = DARK_HERO_PAGES.includes(currentPage) && window.scrollY < 400;
      setOnDarkBg((prev) => (prev === fallbackDark ? prev : fallbackDark));
    };

    const scheduleDetect = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(detectBackdrop);
    };

    detectBackdrop();
    const timer = window.setTimeout(detectBackdrop, 240);
    window.addEventListener('scroll', scheduleDetect, { passive: true });
    window.addEventListener('resize', scheduleDetect, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.clearTimeout(timer);
      window.removeEventListener('scroll', scheduleDetect);
      window.removeEventListener('resize', scheduleDetect);
    };
  }, [currentPage]);

  useEffect(() => {
    const handlePointerDown = (e: PointerEvent) => {
      if (
        servicesDropdownRef.current &&
        !servicesDropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
      }
    };
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleLinkClick = (page: PageRoute, sectionId?: string) => {
    setMobileOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header className="fixed top-3 sm:top-4 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none">
      <div
        className={`pointer-events-auto mx-auto flex h-14 sm:h-[60px] max-w-[1160px] items-center justify-between gap-4 lg:gap-6 px-4 sm:px-6 rounded-full border transition-colors duration-200 ${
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

        {/* Zone 2: Rearranged primary links */}
        <nav
          aria-label="Primary"
          className={`hidden md:flex items-center gap-3.5 lg:gap-6 text-[13px] lg:text-sm font-medium transition-colors ${
            onDarkBg ? 'text-zinc-300' : 'text-zinc-600'
          }`}
        >
          {/* 1. Home */}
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

          {/* 2. Services (Dropdown) */}
          <div
            ref={servicesDropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              aria-haspopup="true"
              aria-expanded={servicesOpen}
              onClick={() => setServicesOpen((prev) => !prev)}
              className={`relative inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 ${
                isServicesActive
                  ? onDarkBg
                    ? 'text-white'
                    : 'text-black'
                  : onDarkBg
                    ? 'hover:text-white'
                    : 'hover:text-black'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
              />
              {isServicesActive && (
                <motion.span
                  layoutId="nav-active-underline"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full ${
                    onDarkBg ? 'bg-white' : 'bg-black'
                  }`}
                />
              )}
            </motion.button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.16, ease: VERITY_EASE }}
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50"
                >
                  <div
                    role="menu"
                    aria-label="Services"
                    className={`min-w-[230px] rounded-2xl border p-1.5 backdrop-blur-xl ${
                      onDarkBg
                        ? 'bg-zinc-950/95 border-white/20 text-zinc-200 shadow-[0_20px_48px_-12px_rgba(0,0,0,0.65)]'
                        : 'bg-white/95 border-black/15 text-zinc-700 shadow-[0_20px_48px_-12px_rgba(0,0,0,0.16)]'
                    }`}
                  >
                    {SERVICES_MENU_ITEMS.map((item, idx) => {
                      const active = currentPage === item.page;
                      return (
                        <React.Fragment key={item.page}>
                          {idx === 1 && (
                            <div
                              className={`my-1 h-px ${
                                onDarkBg ? 'bg-white/10' : 'bg-black/10'
                              }`}
                            />
                          )}
                          <button
                            type="button"
                            role="menuitem"
                            onClick={() => handleLinkClick(item.page)}
                            className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                              active
                                ? onDarkBg
                                  ? 'bg-white text-black'
                                  : 'bg-black text-white'
                                : onDarkBg
                                  ? 'hover:bg-white/10 hover:text-white'
                                  : 'hover:bg-black/5 hover:text-black'
                            }`}
                          >
                            {item.label}
                          </button>
                        </React.Fragment>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 3. Case Studies */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => handleLinkClick('case-studies')}
            className={`relative transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 ${
              currentPage === 'case-studies'
                ? onDarkBg
                  ? 'text-white'
                  : 'text-black'
                : onDarkBg
                  ? 'hover:text-white'
                  : 'hover:text-black'
            }`}
          >
            Case Studies
            {currentPage === 'case-studies' && (
              <motion.span
                layoutId="nav-active-underline"
                className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full ${
                  onDarkBg ? 'bg-white' : 'bg-black'
                }`}
              />
            )}
          </motion.button>

          {/* 4. Partners */}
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

          {/* 5. Insights */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => handleLinkClick('insight')}
            className={`relative transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 ${
              currentPage === 'insight'
                ? onDarkBg
                  ? 'text-white'
                  : 'text-black'
                : onDarkBg
                  ? 'hover:text-white'
                  : 'hover:text-black'
            }`}
          >
            Insights
            {currentPage === 'insight' && (
              <motion.span
                layoutId="nav-active-underline"
                className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full ${
                  onDarkBg ? 'bg-white' : 'bg-black'
                }`}
              />
            )}
          </motion.button>

          {/* 6. About */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => handleLinkClick('about')}
            className={`relative transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 ${
              currentPage === 'about'
                ? onDarkBg
                  ? 'text-white'
                  : 'text-black'
                : onDarkBg
                  ? 'hover:text-white'
                  : 'hover:text-black'
            }`}
          >
            About
            {currentPage === 'about' && (
              <motion.span
                layoutId="nav-active-underline"
                className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full ${
                  onDarkBg ? 'bg-white' : 'bg-black'
                }`}
              />
            )}
          </motion.button>
        </nav>

        {/* Zone 3: 1 primary action (7. Book a Consultation) */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden md:block">
            <RollingButton
              variant={onDarkBg ? 'inverse' : 'primary'}
              onClick={() => handleLinkClick('brief')}
              className="whitespace-nowrap shrink-0"
            >
              Book a Consultation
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
              <button
                type="button"
                onClick={() => handleLinkClick('home')}
                className={`w-full text-left px-3 py-3 text-base font-medium rounded-xl transition-colors cursor-pointer ${
                  onDarkBg
                    ? 'text-zinc-200 hover:text-white hover:bg-white/10'
                    : 'text-zinc-700 hover:text-black hover:bg-black/5'
                }`}
              >
                Home
              </button>

              <div>
                <button
                  type="button"
                  aria-expanded={mobileServicesOpen}
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className={`w-full flex items-center justify-between px-3 py-3 text-base font-medium rounded-xl transition-colors cursor-pointer ${
                    onDarkBg
                      ? 'text-zinc-200 hover:text-white hover:bg-white/10'
                      : 'text-zinc-700 hover:text-black hover:bg-black/5'
                  }`}
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobileServicesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.18, ease: VERITY_EASE }}
                      className="overflow-hidden pl-3 flex flex-col gap-0.5 pb-1"
                    >
                      {SERVICES_MENU_ITEMS.map((item) => (
                        <button
                          key={item.page}
                          type="button"
                          onClick={() => handleLinkClick(item.page)}
                          className={`w-full text-left px-3 py-2.5 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                            currentPage === item.page
                              ? onDarkBg
                                ? 'bg-white/15 text-white'
                                : 'bg-black/10 text-black'
                              : onDarkBg
                                ? 'text-zinc-300 hover:text-white hover:bg-white/10'
                                : 'text-zinc-600 hover:text-black hover:bg-black/5'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={() => handleLinkClick('case-studies')}
                className={`w-full text-left px-3 py-3 text-base font-medium rounded-xl transition-colors cursor-pointer ${
                  onDarkBg
                    ? 'text-zinc-200 hover:text-white hover:bg-white/10'
                    : 'text-zinc-700 hover:text-black hover:bg-black/5'
                }`}
              >
                Case Studies
              </button>

              <button
                type="button"
                onClick={() => handleLinkClick('partners')}
                className={`w-full text-left px-3 py-3 text-base font-medium rounded-xl transition-colors cursor-pointer ${
                  onDarkBg
                    ? 'text-zinc-200 hover:text-white hover:bg-white/10'
                    : 'text-zinc-700 hover:text-black hover:bg-black/5'
                }`}
              >
                Partners
              </button>

              <button
                type="button"
                onClick={() => handleLinkClick('insight')}
                className={`w-full text-left px-3 py-3 text-base font-medium rounded-xl transition-colors cursor-pointer ${
                  currentPage === 'insight'
                    ? onDarkBg
                      ? 'bg-white/15 text-white'
                      : 'bg-black/10 text-black'
                    : onDarkBg
                      ? 'text-zinc-200 hover:text-white hover:bg-white/10'
                      : 'text-zinc-700 hover:text-black hover:bg-black/5'
                }`}
              >
                Insights
              </button>

              <button
                type="button"
                onClick={() => handleLinkClick('about')}
                className={`w-full text-left px-3 py-3 text-base font-medium rounded-xl transition-colors cursor-pointer ${
                  currentPage === 'about'
                    ? onDarkBg
                      ? 'bg-white/15 text-white'
                      : 'bg-black/10 text-black'
                    : onDarkBg
                      ? 'text-zinc-200 hover:text-white hover:bg-white/10'
                      : 'text-zinc-700 hover:text-black hover:bg-black/5'
                }`}
              >
                About
              </button>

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
                  Book a Consultation
                </RollingButton>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

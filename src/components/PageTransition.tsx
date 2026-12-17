import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { PageRoute } from '../data/verityData';

export const PAGE_TITLES: Record<PageRoute, string> = {
  home: 'Home',
  services: 'Services',
  'services/sovereign-intelligence': 'Sovereign Intelligence',
  'services/elastic-infrastructure': 'Elastic Infrastructure',
  'services/defensive-ai': 'Defensive AI',
  'services/ai-first-devops': 'AI-First DevOps',
  partners: 'Partners',
  ritvam: 'Ritvam',
  sutra: 'Sutra',
  dashboard: 'Dashboard',
  brief: 'Book a Consultation',
  'book-consultation': 'Book a Consultation',
  'thank-you': 'Thank You',
  blog: 'Blog',
  insight: 'Insights',
  insights: 'Insights',
  about: 'About',
  changelog: 'Changelog',
  docs: 'Documentation',
  'case-studies': 'Case Studies',
  privacy: 'Privacy Policy',
  'privacy-policy': 'Privacy Policy',
  terms: 'Terms of Service',
  'cookie-policy': 'Cookie Policy',
  refund: 'Cookie Policy',
};

export function getPageTitle(route: PageRoute): string {
  return PAGE_TITLES[route] ?? 'Clarity2Cloud';
}

const BARBA_EASE = [0.76, 0, 0.24, 1] as const;

interface PageTransitionProps {
  pageTitle: string;
}

export function PageTransition({ pageTitle }: PageTransitionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label={`Navigating to ${pageTitle}`}
      initial={prefersReduced ? { opacity: 0 } : { x: '-100%' }}
      animate={prefersReduced ? { opacity: 1 } : { x: '0%' }}
      exit={prefersReduced ? { opacity: 0 } : { x: '100%' }}
      transition={{ duration: prefersReduced ? 0.16 : 0.36, ease: BARBA_EASE }}
      className="fixed inset-0 z-[100] bg-black text-white flex items-center justify-center px-6 select-none pointer-events-auto"
    >
      {/* Subtle vertical edge hairlines for crisp left-to-right wipe definition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-px bg-white/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-px bg-white/15"
      />

      <div className="relative flex flex-col items-center justify-center text-center max-w-4xl">
        <div className="overflow-hidden py-2">
          <motion.span
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, x: -56 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, x: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: 56 }}
            transition={{
              duration: prefersReduced ? 0.14 : 0.34,
              delay: prefersReduced ? 0 : 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="display block text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-white [text-wrap:balance]"
          >
            {pageTitle}
          </motion.span>
        </div>

        <motion.span
          aria-hidden="true"
          initial={prefersReduced ? { opacity: 0 } : { scaleX: 0, opacity: 0.4 }}
          animate={prefersReduced ? { opacity: 1 } : { scaleX: 1, opacity: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { scaleX: 0, opacity: 0, originX: 1 }}
          transition={{
            duration: prefersReduced ? 0.14 : 0.4,
            delay: prefersReduced ? 0 : 0.14,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-4 block h-[2px] w-20 origin-left rounded-full bg-white/80"
        />
      </div>
    </motion.div>
  );
}

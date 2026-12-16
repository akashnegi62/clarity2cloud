/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { PageRoute } from './data/verityData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { Footer } from './components/FaqAndFooter';
import {
  BlogPage,
  BriefRequestPage,
  ChangelogPage,
  DashboardPage,
  DocsOrCasesPage,
  LegalPage,
} from './components/SecondaryPages';
import { RitvamPage } from './components/RitvamPage';
import { SutraPage } from './components/SutraPage';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PartnersPage, PartnersSection } from './components/PartnersSection';
import { InsightsSection } from './components/SecondaryPages';
import { VERITY_EASE } from './components/MotionPrimitives';

const VALID_ROUTES: PageRoute[] = [
  'home',
  'partners',
  'ritvam',
  'sutra',
  'dashboard',
  'brief',
  'blog',
  'changelog',
  'docs',
  'case-studies',
  'privacy',
  'terms',
  'refund',
];

function getRouteFromLocation(): { page: PageRoute; sectionId?: string } {
  if (typeof window === 'undefined') return { page: 'home' };
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  const hash = window.location.hash.replace(/^#/, '');
  if (!path || path === 'home') {
    return { page: 'home', sectionId: hash || undefined };
  }
  if (VALID_ROUTES.includes(path as PageRoute)) {
    return { page: path as PageRoute };
  }
  return { page: 'home' };
}

export default function App() {
  const [page, setPage] = useState<PageRoute>(() => getRouteFromLocation().page);

  useEffect(() => {
    const initial = getRouteFromLocation();
    if (initial.page === 'home' && initial.sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(initial.sectionId!);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
    }

    const handlePopState = () => {
      const next = getRouteFromLocation();
      setPage(next.page);
      if (next.page === 'home' && next.sectionId) {
        window.setTimeout(() => {
          const el = document.getElementById(next.sectionId!);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = useCallback((targetPage: PageRoute, sectionId?: string) => {
    setPage(targetPage);

    const nextUrl =
      targetPage === 'home'
        ? sectionId
          ? `/#${sectionId}`
          : '/'
        : `/${targetPage}`;

    if (typeof window !== 'undefined' && window.location.pathname + window.location.hash !== nextUrl) {
      window.history.pushState({ page: targetPage, sectionId }, '', nextUrl);
    }

    if (targetPage === 'home' && sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-black relative">
        <Navbar currentPage={page} onNavigate={handleNavigate} />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            {page === 'home' && (
              <motion.div
                key="home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: VERITY_EASE }}
              >
                <HeroSection onNavigate={handleNavigate} />
                <AboutSection onNavigate={handleNavigate} />
                <ServicesSection onNavigate={handleNavigate} />
                <PartnersSection />
                <InsightsSection onNavigate={handleNavigate} />
              </motion.div>
            )}

            {page === 'ritvam' && (
              <motion.div
                key="ritvam"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: VERITY_EASE }}
              >
                <RitvamPage onNavigate={handleNavigate} />
              </motion.div>
            )}

            {page === 'sutra' && (
              <motion.div
                key="sutra"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: VERITY_EASE }}
              >
                <SutraPage onNavigate={handleNavigate} />
              </motion.div>
            )}

            {page === 'partners' && (
              <motion.div
                key="partners"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: VERITY_EASE }}
              >
                <PartnersPage onNavigate={handleNavigate} />
              </motion.div>
            )}



            {page === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: VERITY_EASE }}
              >
                <DashboardPage onNavigate={handleNavigate} />
              </motion.div>
            )}

            {page === 'brief' && (
              <motion.div
                key="brief"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: VERITY_EASE }}
              >
                <BriefRequestPage onNavigate={handleNavigate} />
              </motion.div>
            )}

            {page === 'blog' && (
              <motion.div
                key="blog"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: VERITY_EASE }}
              >
                <BlogPage onNavigate={handleNavigate} />
              </motion.div>
            )}

            {page === 'changelog' && (
              <motion.div
                key="changelog"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: VERITY_EASE }}
              >
                <ChangelogPage onNavigate={handleNavigate} />
              </motion.div>
            )}

            {(page === 'docs' || page === 'case-studies') && (
              <motion.div
                key={page}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: VERITY_EASE }}
              >
                <DocsOrCasesPage type={page} onNavigate={handleNavigate} />
              </motion.div>
            )}

            {(page === 'privacy' || page === 'terms' || page === 'refund') && (
              <motion.div
                key={page}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: VERITY_EASE }}
              >
                <LegalPage type={page} onNavigate={handleNavigate} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}

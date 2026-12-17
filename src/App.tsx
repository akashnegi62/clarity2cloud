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
import ServicesPage from './services/page';
import SovereignIntelligencePage from './services/sovereign-intelligence/page';
import ElasticInfrastructurePage from './services/elastic-infrastructure/page';
import DefensiveAiPage from './services/defensive-ai/page';
import AiFirstDevopsPage from './services/ai-first-devops/page';
import CaseStudiesPage from './case-studies/page';
import AboutPage from './about/page';
import InsightPage from './insight/page';
import InsightsFolderPage from './insights/page';
import BookConsultationPage from './book-consultation/page';
import ThankYouPage from './thank-you/page';
import PrivacyPolicyPage from './privacy-policy/page';
import TermsPage from './terms/page';
import CookiePolicyPage from './cookie-policy/page';

const VALID_ROUTES: PageRoute[] = [
  'home',
  'services',
  'services/sovereign-intelligence',
  'services/elastic-infrastructure',
  'services/defensive-ai',
  'services/ai-first-devops',
  'partners',
  'ritvam',
  'sutra',
  'dashboard',
  'brief',
  'book-consultation',
  'thank-you',
  'blog',
  'insight',
  'insights',
  'about',
  'changelog',
  'docs',
  'case-studies',
  'privacy',
  'privacy-policy',
  'terms',
  'cookie-policy',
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
  const [isTransitioning, setIsTransitioning] = useState(false);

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
      setIsTransitioning(true);
      setTimeout(() => {
        setPage(next.page);
        if (next.page === 'home' && next.sectionId) {
          window.setTimeout(() => {
            const el = document.getElementById(next.sectionId!);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }, 60);
        } else {
          window.scrollTo({ top: 0, behavior: 'instant' });
        }
        setTimeout(() => setIsTransitioning(false), 250);
      }, 220);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = useCallback((targetPage: PageRoute, sectionId?: string) => {
    if (targetPage === page && !sectionId) return;

    setIsTransitioning(true);

    setTimeout(() => {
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
        window.scrollTo({ top: 0, behavior: 'instant' });
      }

      if (typeof document !== 'undefined' && targetPage !== 'services' && !targetPage.startsWith('services/')) {
        document.title = 'Clarity2Cloud Technology — Architect of the AI-Driven Enterprise';
      }

      setTimeout(() => {
        setIsTransitioning(false);
      }, 250);
    }, 220);
  }, [page]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-black relative">
        {/* Barba.js Style Page Transition Curtain Overlay */}
        <AnimatePresence>
          {isTransitioning && (
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: '0%' }}
              exit={{ y: '-100%' }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 z-50 bg-black flex items-center justify-center text-white pointer-events-none"
            >
              <div className="flex flex-col items-center gap-3">
                <span className="h-6 w-6 rounded-full border-2 border-white/20 border-t-white animate-spin" />
                <span className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                  Loading View...
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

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

            {page === 'services' && (
              <motion.div
                key="services"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: VERITY_EASE }}
              >
                <ServicesPage />
              </motion.div>
            )}

            {page === 'services/sovereign-intelligence' && (
              <motion.div
                key="services-sovereign"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: VERITY_EASE }}
              >
                <SovereignIntelligencePage onNavigate={handleNavigate} />
              </motion.div>
            )}

            {page === 'services/elastic-infrastructure' && (
              <motion.div
                key="services-elastic"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: VERITY_EASE }}
              >
                <ElasticInfrastructurePage onNavigate={handleNavigate} />
              </motion.div>
            )}

            {page === 'services/defensive-ai' && (
              <motion.div
                key="services-defensive"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: VERITY_EASE }}
              >
                <DefensiveAiPage onNavigate={handleNavigate} />
              </motion.div>
            )}

            {page === 'services/ai-first-devops' && (
              <motion.div
                key="services-devops"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: VERITY_EASE }}
              >
                <AiFirstDevopsPage onNavigate={handleNavigate} />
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

            {(page === 'brief' || page === 'book-consultation') && (
              <motion.div
                key="brief"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: VERITY_EASE }}
              >
                <BookConsultationPage onNavigate={handleNavigate} />
              </motion.div>
            )}

            {page === 'thank-you' && (
              <motion.div
                key="thank-you"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: VERITY_EASE }}
              >
                <ThankYouPage onNavigate={handleNavigate} />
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

            {page === 'case-studies' && (
              <motion.div
                key="case-studies"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: VERITY_EASE }}
              >
                <CaseStudiesPage onNavigate={handleNavigate} />
              </motion.div>
            )}

            {(page === 'insight' || page === 'insights') && (
              <motion.div
                key="insight"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: VERITY_EASE }}
              >
                <InsightsFolderPage onNavigate={handleNavigate} />
              </motion.div>
            )}

            {page === 'about' && (
              <motion.div
                key="about"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: VERITY_EASE }}
              >
                <AboutPage onNavigate={handleNavigate} />
              </motion.div>
            )}

            {page === 'docs' && (
              <motion.div
                key="docs"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: VERITY_EASE }}
              >
                <DocsOrCasesPage type="docs" onNavigate={handleNavigate} />
              </motion.div>
            )}

            {(page === 'privacy' || page === 'privacy-policy') && (
              <motion.div
                key="privacy"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: VERITY_EASE }}
              >
                <PrivacyPolicyPage onNavigate={handleNavigate} />
              </motion.div>
            )}

            {page === 'terms' && (
              <motion.div
                key="terms"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: VERITY_EASE }}
              >
                <TermsPage onNavigate={handleNavigate} />
              </motion.div>
            )}

            {(page === 'cookie-policy' || page === 'refund') && (
              <motion.div
                key="cookie-policy"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: VERITY_EASE }}
              >
                <CookiePolicyPage onNavigate={handleNavigate} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}

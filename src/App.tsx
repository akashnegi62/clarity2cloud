/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { PageRoute } from './data/verityData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { Footer } from './components/FaqAndFooter';
import {
  BlogPage,
  ChangelogPage,
  DashboardPage,
  DocsOrCasesPage,
} from './components/SecondaryPages';
import { RitvamPage } from './components/RitvamPage';
import { SutraPage } from './components/SutraPage';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PartnersPage, PartnersSection } from './components/PartnersSection';
import { InsightsSection } from './components/SecondaryPages';
import { getPageTitle, PageTransition } from './components/PageTransition';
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
  const [transitionTitle, setTransitionTitle] = useState('');
  const timersRef = useRef<number[]>([]);

  const clearTransitionTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const runTransition = useCallback(
    (targetPage: PageRoute, onCovered: () => void) => {
      clearTransitionTimers();
      setTransitionTitle(getPageTitle(targetPage));
      setIsTransitioning(true);

      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const swapDelay = reducedMotion ? 110 : 370;
      const exitDelay = reducedMotion ? 220 : 620;

      const swapTimer = window.setTimeout(() => {
        onCovered();
      }, swapDelay);

      const exitTimer = window.setTimeout(() => {
        setIsTransitioning(false);
      }, exitDelay);

      timersRef.current.push(swapTimer, exitTimer);
    },
    [clearTransitionTimers]
  );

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
      runTransition(next.page, () => {
        setPage(next.page);
        if (next.page === 'home' && next.sectionId) {
          window.setTimeout(() => {
            const el = document.getElementById(next.sectionId!);
            if (el) {
              el.scrollIntoView({ behavior: 'instant', block: 'start' });
            }
          }, 40);
        } else {
          window.scrollTo({ top: 0, behavior: 'instant' });
        }
      });
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      clearTransitionTimers();
    };
  }, [clearTransitionTimers, runTransition]);

  const handleNavigate = useCallback(
    (targetPage: PageRoute, sectionId?: string) => {
      if (targetPage === page && !sectionId) return;

      // In-page anchor scroll on the same page skips the full-screen page wipe
      if (targetPage === page && sectionId) {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        return;
      }

      runTransition(targetPage, () => {
        setPage(targetPage);

        const nextUrl =
          targetPage === 'home'
            ? sectionId
              ? `/#${sectionId}`
              : '/'
            : `/${targetPage}`;

        if (
          typeof window !== 'undefined' &&
          window.location.pathname + window.location.hash !== nextUrl
        ) {
          window.history.pushState({ page: targetPage, sectionId }, '', nextUrl);
        }

        if (targetPage === 'home' && sectionId) {
          window.setTimeout(() => {
            const el = document.getElementById(sectionId);
            if (el) {
              el.scrollIntoView({ behavior: 'instant', block: 'start' });
            }
          }, 40);
        } else {
          window.scrollTo({ top: 0, behavior: 'instant' });
        }

        if (
          typeof document !== 'undefined' &&
          targetPage !== 'services' &&
          !targetPage.startsWith('services/')
        ) {
          document.title = 'Clarity2Cloud Technology — Architect of the AI-Driven Enterprise';
        }
      });
    },
    [page, runTransition]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-black relative">
        {/* Barba.js Left-to-Right Page Transition Curtain Overlay */}
        <AnimatePresence>
          {isTransitioning && (
            <PageTransition key={transitionTitle} pageTitle={transitionTitle} />
          )}
        </AnimatePresence>

        <Navbar currentPage={page} onNavigate={handleNavigate} />

        <main className="flex-1">
          {page === 'home' && (
            <div>
              <HeroSection onNavigate={handleNavigate} />
              <AboutSection onNavigate={handleNavigate} />
              <ServicesSection onNavigate={handleNavigate} />
              <PartnersSection />
              <InsightsSection onNavigate={handleNavigate} />
            </div>
          )}

          {page === 'ritvam' && <RitvamPage onNavigate={handleNavigate} />}

          {page === 'sutra' && <SutraPage onNavigate={handleNavigate} />}

          {page === 'services' && <ServicesPage />}

          {page === 'services/sovereign-intelligence' && (
            <SovereignIntelligencePage onNavigate={handleNavigate} />
          )}

          {page === 'services/elastic-infrastructure' && (
            <ElasticInfrastructurePage onNavigate={handleNavigate} />
          )}

          {page === 'services/defensive-ai' && (
            <DefensiveAiPage onNavigate={handleNavigate} />
          )}

          {page === 'services/ai-first-devops' && (
            <AiFirstDevopsPage onNavigate={handleNavigate} />
          )}

          {page === 'partners' && <PartnersPage onNavigate={handleNavigate} />}

          {page === 'dashboard' && <DashboardPage onNavigate={handleNavigate} />}

          {(page === 'brief' || page === 'book-consultation') && (
            <BookConsultationPage onNavigate={handleNavigate} />
          )}

          {page === 'thank-you' && <ThankYouPage onNavigate={handleNavigate} />}

          {page === 'blog' && <BlogPage onNavigate={handleNavigate} />}

          {page === 'changelog' && <ChangelogPage onNavigate={handleNavigate} />}

          {page === 'case-studies' && <CaseStudiesPage onNavigate={handleNavigate} />}

          {(page === 'insight' || page === 'insights') && (
            <InsightsFolderPage onNavigate={handleNavigate} />
          )}

          {page === 'about' && <AboutPage onNavigate={handleNavigate} />}

          {page === 'docs' && <DocsOrCasesPage type="docs" onNavigate={handleNavigate} />}

          {(page === 'privacy' || page === 'privacy-policy') && (
            <PrivacyPolicyPage onNavigate={handleNavigate} />
          )}

          {page === 'terms' && <TermsPage onNavigate={handleNavigate} />}

          {(page === 'cookie-policy' || page === 'refund') && (
            <CookiePolicyPage onNavigate={handleNavigate} />
          )}
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { PageRoute } from './data/verityData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturesShowcase } from './components/FeaturesShowcase';
import { UseCasesSection } from './components/UseCasesSection';
import { HowItWorksAndTeam } from './components/HowItWorksAndTeam';
import { ComparisonAndTestimonials } from './components/ComparisonAndTestimonials';
import { IntegrationsAndPricing } from './components/IntegrationsAndPricing';
import { BottomCta, FaqSection, Footer } from './components/FaqAndFooter';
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
import { InsightsSection } from './components/SecondaryPages';
import { VERITY_EASE } from './components/MotionPrimitives';

export default function App() {
  const [page, setPage] = useState<PageRoute>('home');

  const handleNavigate = useCallback((targetPage: PageRoute, sectionId?: string) => {
    setPage(targetPage);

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
                <InsightsSection onNavigate={handleNavigate} />
                <FeaturesShowcase onNavigate={handleNavigate} />
                <UseCasesSection />
                <HowItWorksAndTeam onNavigate={handleNavigate} />
                <ComparisonAndTestimonials onNavigate={handleNavigate} />
                <IntegrationsAndPricing onNavigate={handleNavigate} />
                <FaqSection />
                <BottomCta onNavigate={handleNavigate} />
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

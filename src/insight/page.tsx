import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PageRoute } from '../data/verityData';
import { InsightsSection } from '../components/SecondaryPages';
import { BottomCta } from '../components/FaqAndFooter';
import {
  AnimatedText,
  RollingButton,
  VERITY_EASE,
} from '../components/MotionPrimitives';

interface InsightPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const INSIGHT_SPECS = [
  { num: '01', label: 'AI Architecture & Deployment Frameworks' },
  { num: '02', label: 'Data Sovereignty & Security Briefs' },
  { num: '03', label: 'Enterprise AI Economics & TCO' },
];

export default function InsightPage({ onNavigate }: InsightPageProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    document.title = 'Insights & Perspectives | Clarity2Cloud Technology';
  }, []);

  return (
    <div className="bg-white text-black">
      {/* Section 1: Architectural Hero */}
      <section className="relative overflow-hidden bg-black text-white min-h-[82vh] flex flex-col justify-between pt-32 pb-12 sm:pt-40 sm:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden bg-zinc-950"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_40%,rgba(255,255,255,0.08),transparent_60%)]" />
          <img
            src="/src/assets/images/insight_hero_1797491087506.jpg"
            alt="Enterprise research library and dark archival intelligence gallery"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-right opacity-85 select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/82 to-black/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1200px] w-full px-5 sm:px-6 lg:px-8 my-auto py-8">
          <div className="max-w-3xl text-left">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: VERITY_EASE }}
              className="font-mono text-xs sm:text-[13px] tracking-[0.08em] text-zinc-300 mb-5"
            >
              Research &amp; Advisory · Insights
            </motion.p>

            <AnimatedText
              as="h1"
              immediate
              delay={0.05}
              lines={[
                { text: 'Perspectives on Enterprise AI' },
                { text: 'Readiness & Architecture' },
              ]}
              className="display text-[clamp(2.35rem,5.2vw,4.35rem)] font-semibold leading-[1.03] text-white [text-wrap:balance]"
            />

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: VERITY_EASE }}
              className="mt-6 max-w-2xl text-lg sm:text-[21px] font-medium leading-snug text-zinc-100 [text-wrap:balance]"
            >
              Practical guidance, frameworks, and architecture blueprints written by our consulting
              practitioners.
            </motion.p>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: VERITY_EASE }}
              className="mt-3.5 max-w-xl text-base sm:text-[17px] leading-relaxed text-zinc-300"
            >
              Explore field guides on sovereign intelligence, data governance, cloud economics, and
              production AI operations.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: VERITY_EASE }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <RollingButton
                variant="inverse"
                onClick={() => onNavigate('brief')}
                icon={<ArrowRight className="w-4 h-4" />}
                className="!text-[15px] sm:!text-base !px-6 !py-3 !min-h-[48px] whitespace-nowrap shrink-0"
              >
                Book a Consultation
              </RollingButton>
            </motion.div>
          </div>
        </div>

        {/* Bottom Architectural Anchor Strip */}
        <div className="relative z-10 mx-auto max-w-[1200px] w-full px-5 sm:px-6 lg:px-8 pt-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 pt-6 border-t border-white/15 text-left">
            {INSIGHT_SPECS.map((spec) => (
              <div key={spec.num} className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-zinc-400 tnum">{spec.num}</span>
                <span className="text-sm font-medium text-zinc-200">{spec.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Insights Section Content */}
      <InsightsSection onNavigate={onNavigate} />

      {/* Bottom CTA */}
      <BottomCta onNavigate={onNavigate} />
    </div>
  );
}

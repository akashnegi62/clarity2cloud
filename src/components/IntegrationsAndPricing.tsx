import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ENTERPRISE_INTEGRATIONS, PageRoute } from '../data/verityData';
import { EnterpriseGlyph } from './BrandIcons';
import {
  AnimatedText,
  BlackWaveBackdrop,
  Reveal,
  RollingButton,
  VERITY_SPRING,
} from './MotionPrimitives';

interface IntegrationsSectionProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function IntegrationsAndPricing({ onNavigate }: IntegrationsSectionProps) {
  const prefersReduced = useReducedMotion();
  const tickerItems = [...ENTERPRISE_INTEGRATIONS, ...ENTERPRISE_INTEGRATIONS];

  return (
    <section className="relative overflow-hidden py-20 sm:py-28 bg-black text-white border-t border-white/15">
      <BlackWaveBackdrop />
      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="eyebrow text-zinc-400">Enterprise Ecosystem</p>
              <AnimatedText
                as="h2"
                lines={[{ text: 'Connects to the systems you already run.' }]}
                className="display mt-3 text-3xl sm:text-4xl lg:text-[2.9rem] font-semibold leading-[1.08] text-white [text-wrap:balance]"
              />
              <p className="mt-4 text-base text-zinc-300">
                Sutra indexes permissions and live signals directly across your CRM, ERP, cloud
                accounts, and ticketing stack — governed end to end by Ritvam.
              </p>
            </div>
            <RollingButton
              variant="secondary-dark"
              onClick={() => onNavigate('brief')}
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Request Architecture Brief
            </RollingButton>
          </div>
        </Reveal>

        {/* Smooth Scrolling Enterprise Marquee */}
        <div className="mt-10 marquee-pause py-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="flex w-max gap-4 animate-marquee-left">
            {tickerItems.map((system, idx) => (
              <motion.div
                key={`m-${idx}-${system}`}
                whileHover={prefersReduced ? undefined : { y: -3, scale: 1.03 }}
                transition={VERITY_SPRING}
                className="group inline-flex items-center gap-3 rounded-full border border-white/15 bg-zinc-950 px-5 py-3 shrink-0 hover:border-white/35 transition-colors"
              >
                <span className="transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                  <EnterpriseGlyph name={system} className="w-5 h-5" />
                </span>
                <span className="font-display text-sm font-medium text-white whitespace-nowrap">
                  {system}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check, Layers, Lock, ShieldCheck } from 'lucide-react';
import {
  PageRoute,
  PLATFORM_STATS,
  PRICING_MODULES,
  WHY_THQ_POINTS,
} from '../data/verityData';
import {
  AnimatedCounter,
  AnimatedIconBadge,
  AnimatedText,
  BlackWaveBackdrop,
  InteractiveCard,
  Reveal,
  RollingButton,
  VERITY_SPRING,
} from './MotionPrimitives';

interface ComparisonAndTestimonialsProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const WHY_ICONS = [
  <ShieldCheck className="w-5 h-5 text-black" key="0" />,
  <Layers className="w-5 h-5 text-black" key="1" />,
  <Lock className="w-5 h-5 text-black" key="2" />,
];

export function ComparisonAndTestimonials({ onNavigate }: ComparisonAndTestimonialsProps) {
  const prefersReduced = useReducedMotion();

  return (
    <>
      {/* Section 7: How we price (Black) */}
      <section id="pricing" className="relative overflow-hidden py-20 sm:py-28 bg-black text-white border-t border-white/15">
        <BlackWaveBackdrop />
        <div className="relative mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="eyebrow text-zinc-400">How we price</p>
              <AnimatedText
                as="h2"
                lines={[{ text: 'Priced like infrastructure. Not like seats.' }]}
                className="display mt-3 text-3xl sm:text-4xl lg:text-[2.9rem] font-semibold leading-[1.08] text-white [text-wrap:balance]"
              />
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-300">
                Ritvam is the anchor subscription. Sutra and MIRA attach as modules. On-premises
                appliances are custom and SLA-backed. No self-serve tiers — pricing is mapped to
                your environment, the way infrastructure procurement actually works.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PRICING_MODULES.map((mod, idx) => {
              const featured = mod.id === 'ritvam-pricing';
              return (
                <Reveal key={mod.id} delay={idx * 0.06} className="flex">
                  <InteractiveCard
                    className={`relative flex h-full w-full flex-col justify-between rounded-3xl border p-8 transition-colors ${
                      featured
                        ? 'border-white bg-white text-black shadow-[0_24px_60px_-24px_rgba(255,255,255,0.22)]'
                        : 'border-white/15 bg-zinc-950 text-white hover:border-white/35'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="display text-2xl font-semibold">{mod.name}</h3>
                        <span
                          className={`font-mono text-xs font-medium ${
                            featured ? 'text-black' : 'text-zinc-400'
                          }`}
                        >
                          {mod.tierLabel}
                        </span>
                      </div>

                      <p
                        className={`mt-4 text-[15px] leading-relaxed ${
                          featured ? 'text-zinc-700' : 'text-zinc-300'
                        }`}
                      >
                        {mod.description}
                      </p>

                      <p
                        className={`mt-3 text-xs font-mono ${
                          featured ? 'text-black' : 'text-zinc-400'
                        }`}
                      >
                        {mod.billingModel}
                      </p>

                      <ul
                        className={`mt-6 pt-6 border-t space-y-3 ${
                          featured ? 'border-black/10' : 'border-white/15'
                        }`}
                      >
                        {mod.highlights.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5 text-sm">
                            <Check
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                featured ? 'text-black' : 'text-white'
                              }`}
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8">
                      <RollingButton
                        variant={featured ? 'primary' : 'secondary-dark'}
                        className="w-full"
                        onClick={() => onNavigate('brief')}
                        icon={<ArrowRight className="w-4 h-4" />}
                      >
                        {mod.cta}
                      </RollingButton>
                    </div>
                  </InteractiveCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 8: Why Clarity2Cloud wins + Metrics (White) */}
      <section className="py-20 sm:py-28 bg-white text-black border-t border-black/10">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="eyebrow text-zinc-500">Why Clarity2Cloud wins</p>
              <AnimatedText
                as="h2"
                lines={[{ text: 'Not another wrapper. An actual control plane.' }]}
                className="display mt-3 text-3xl sm:text-4xl lg:text-[2.9rem] font-semibold leading-[1.08] text-black [text-wrap:balance]"
              />
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-600">
                Most “enterprise AI” is a chatbot with a dashboard bolted on. Clarity2Cloud is infrastructure
                — governance, context, and sovereign inference as distinct, auditable pillars.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {WHY_THQ_POINTS.map((point, idx) => (
              <Reveal key={point.title} delay={idx * 0.06} className="flex">
                <InteractiveCard className="w-full rounded-3xl border border-black/10 bg-white p-6 sm:p-8 hover:border-black/35 transition-colors">
                  <AnimatedIconBadge className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 bg-zinc-100">
                    {WHY_ICONS[idx]}
                  </AnimatedIconBadge>
                  <h3 className="display mt-5 text-xl font-semibold text-black">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-zinc-600">
                    {point.detail}
                  </p>
                </InteractiveCard>
              </Reveal>
            ))}
          </div>

          {/* 4 Quantified Architecture Metrics */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-black/10 rounded-3xl border border-black/10 bg-zinc-50 overflow-hidden">
            {PLATFORM_STATS.map((stat) => (
              <motion.div
                key={stat.label}
                whileHover={prefersReduced ? undefined : { backgroundColor: '#ffffff' }}
                transition={VERITY_SPRING}
                className="p-6 sm:p-8 transition-colors"
              >
                <p className="display text-4xl sm:text-5xl font-semibold text-black">
                  <AnimatedCounter value={stat.value} decimals={0} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-sm font-semibold text-black">{stat.label}</p>
                <p className="mt-1 text-xs text-zinc-500">{stat.sublabel}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

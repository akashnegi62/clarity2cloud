import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, Cpu, Database, Globe, Lock, ShieldAlert, ShieldCheck } from 'lucide-react';
import { CONTROL_PILLARS, PageRoute, THE_GAPS } from '../data/verityData';
import {
  AnimatedIconBadge,
  AnimatedText,
  InteractiveCard,
  Reveal,
  RollingButton,
} from './MotionPrimitives';

interface FeaturesShowcaseProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const GAP_ICONS = [
  <ShieldAlert className="w-5 h-5 text-black" key="gov" />,
  <Database className="w-5 h-5 text-black" key="ctx" />,
  <Globe className="w-5 h-5 text-black" key="sov" />,
];

const PILLAR_ICONS = {
  ritvam: <ShieldCheck className="w-5 h-5 text-white" />,
  sutra: <Database className="w-5 h-5 text-black" />,
  mira: <Cpu className="w-5 h-5 text-black" />,
};

const PILLAR_GRADIENTS = {
  ritvam:
    'bg-[radial-gradient(circle_at_96%_4%,rgba(168,85,247,0.58)_0%,rgba(126,34,206,0.24)_36%,transparent_68%)]',
  sutra:
    'bg-[radial-gradient(circle_at_96%_4%,rgba(59,130,246,0.42)_0%,rgba(37,99,235,0.14)_36%,transparent_68%)]',
  mira:
    'bg-[radial-gradient(circle_at_96%_4%,rgba(16,185,129,0.42)_0%,rgba(5,150,105,0.14)_36%,transparent_68%)]',
};

export function FeaturesShowcase({ onNavigate }: FeaturesShowcaseProps) {
  const [focusedPillar, setFocusedPillar] = useState<'ritvam' | 'sutra' | 'mira'>('ritvam');

  return (
    <>
      {/* Section 2: The Gap (White) */}
      <section className="py-20 sm:py-28 bg-white text-black border-t border-black/10">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="eyebrow text-zinc-500">The Gap</p>
              <AnimatedText
                as="h2"
                className="display mt-3 text-3xl sm:text-4xl lg:text-[2.9rem] font-semibold leading-[1.08] text-black [text-wrap:balance]"
                lines={[{ text: 'Anyone can build an agent. Almost no one can govern one.' }]}
              />
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-600">
                Anyone can build an agent in a weekend. What a bank can’t buy off the shelf is the
                layer underneath — the part that decides what an agent may do, what it knows, and
                where it runs.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {THE_GAPS.map((gap, idx) => (
              <Reveal key={gap.id} delay={idx * 0.06} className="flex">
                <InteractiveCard className="flex flex-col justify-between w-full rounded-3xl border border-black/10 bg-white p-6 sm:p-8 hover:border-black/35 hover:shadow-[0_20px_48px_-28px_rgba(0,0,0,0.16)] transition-colors">
                  <div>
                    <div className="flex items-center justify-between">
                      <AnimatedIconBadge className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 bg-zinc-100">
                        {GAP_ICONS[idx]}
                      </AnimatedIconBadge>
                      <span className="font-mono text-xs text-zinc-500 tnum">0{idx + 1}</span>
                    </div>
                    <h3 className="display mt-6 text-xl font-semibold text-black">
                      {gap.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-zinc-600">
                      {gap.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-black/10 text-xs text-zinc-500">
                    {gap.impact}
                  </div>
                </InteractiveCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: The Control Plane (White) */}
      <section id="control-plane" className="py-20 sm:py-28 bg-white text-black border-t border-black/10">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="eyebrow text-zinc-500">The Control Plane</p>
              <AnimatedText
                as="h2"
                className="display mt-3 text-3xl sm:text-4xl lg:text-[2.9rem] font-semibold leading-[1.08] text-black [text-wrap:balance]"
                lines={[{ text: 'The layer underneath everything else.' }]}
              />
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-600">
                Ritvam is the anchor — every request passes through it, no exceptions. Sutra and
                MIRA attach on top. Everything else runs downstream, governed.
              </p>
            </div>
          </Reveal>

          {/* Architectural Anchor Strip */}
          <motion.div
            whileHover={{ y: -2 }}
            transition={{ type: 'spring', stiffness: 360, damping: 26 }}
            className="group mt-10 rounded-2xl border border-black/10 bg-zinc-50 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-black/25 transition-colors"
          >
            <div className="flex items-center gap-3">
              <AnimatedIconBadge className="inline-flex">
                <Lock className="w-5 h-5 text-black shrink-0" />
              </AnimatedIconBadge>
              <div>
                <p className="font-display text-sm font-semibold text-black">
                  Anchor · Ritvam mandatory chokepoint
                </p>
                <p className="text-xs text-zinc-600">
                  Every agent action, Sutra context query, and MIRA model route executes downstream
                  of Ritvam.
                </p>
              </div>
            </div>
            <span className="font-mono text-xs text-black font-medium shrink-0">
              Non-bypassable architecture
            </span>
          </motion.div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {CONTROL_PILLARS.map((pillar, idx) => {
              const isRitvam = pillar.id === 'ritvam';
              const isHighlighted = !isRitvam && focusedPillar === pillar.id;
              return (
                <Reveal key={pillar.id} delay={idx * 0.07} className="flex">
                  <InteractiveCard
                    onMouseEnter={() => setFocusedPillar(pillar.id)}
                    className={`relative overflow-hidden flex flex-col justify-between w-full rounded-3xl border p-7 sm:p-8 transition-colors duration-200 ${
                      isRitvam
                        ? 'border-black bg-black text-white shadow-[0_24px_60px_-24px_rgba(0,0,0,0.38)]'
                        : isHighlighted
                          ? 'border-black/35 bg-white text-black shadow-[0_18px_46px_-26px_rgba(0,0,0,0.16)]'
                          : 'border-black/15 bg-white text-black shadow-[0_18px_46px_-26px_rgba(0,0,0,0.1)]'
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 transition-opacity duration-300 opacity-90 group-hover:opacity-100 ${PILLAR_GRADIENTS[pillar.id]}`}
                    />
                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <AnimatedIconBadge
                            className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
                              isRitvam
                                ? 'border-white/15 bg-zinc-900/90'
                                : 'border-black/10 bg-zinc-100/90'
                            }`}
                          >
                            {PILLAR_ICONS[pillar.id]}
                          </AnimatedIconBadge>
                          <div>
                            <h3 className="display text-xl font-semibold">{pillar.name}</h3>
                            <p
                              className={`text-xs ${
                                isRitvam ? 'text-zinc-400' : 'text-zinc-600'
                              }`}
                            >
                              {pillar.role}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`text-xs font-mono whitespace-nowrap ${
                            isRitvam ? 'text-purple-200 font-semibold' : 'text-black font-medium'
                          }`}
                        >
                          {pillar.tag}
                        </span>
                      </div>

                      <p className="mt-5 font-display text-base font-medium">
                        {pillar.headline}
                      </p>
                      <p
                        className={`mt-2 text-sm leading-relaxed ${
                          isRitvam ? 'text-zinc-300' : 'text-zinc-600'
                        }`}
                      >
                        {pillar.description}
                      </p>

                      <ul
                        className={`mt-5 pt-5 border-t space-y-2.5 ${
                          isRitvam ? 'border-white/15' : 'border-black/10'
                        }`}
                      >
                        {pillar.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-xs">
                            <Check
                              className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                                isRitvam ? 'text-purple-300' : 'text-black'
                              }`}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div
                      className={`relative z-10 mt-7 pt-4 border-t ${
                        isRitvam ? 'border-white/15' : 'border-black/10'
                      }`}
                    >
                      <RollingButton
                        variant={isRitvam ? 'inverse' : 'secondary'}
                        className="w-full"
                        onClick={() =>
                          onNavigate(
                            isRitvam
                              ? 'services/sovereign-intelligence'
                              : pillar.id === 'sutra'
                                ? 'sutra'
                                : 'brief'
                          )
                        }
                        icon={<ArrowRight className="w-4 h-4" />}
                      >
                        {pillar.cta}
                      </RollingButton>
                    </div>
                  </InteractiveCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

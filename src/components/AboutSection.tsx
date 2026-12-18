import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  ExternalLink,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { PageRoute } from '../data/verityData';
import {
  AnimatedIconBadge,
  AnimatedText,
  BlackWaveBackdrop,
  InteractiveCard,
  Reveal,
  VERITY_EASE,
  VERITY_SPRING,
} from './MotionPrimitives';

interface AboutSectionProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const REALITY_ITEMS = [
  {
    id: 'stacks',
    pairIndex: 0,
    title: 'Disconnected stacks',
    detail: 'Cloud, data, and AI initiatives live in silos',
    tag: 'Siloed',
    offsetClass: 'sm:ml-10 lg:ml-14',
  },
  {
    id: 'investment',
    pairIndex: 1,
    title: 'Unproven AI investment',
    detail: 'Pilots multiply without a scalable path to ROI',
    tag: 'No ROI',
    offsetClass: 'sm:mr-8 lg:mr-10',
  },
  {
    id: 'drag',
    pairIndex: 2,
    title: 'Operational drag',
    detail: 'Manual workflows and brittle integrations slow delivery',
    tag: 'Fragile',
    offsetClass: 'sm:-ml-4 lg:-ml-6',
  },
];

const APPROACH_ITEMS = [
  {
    id: 'clarity',
    title: 'Strategic clarity',
    description:
      'A pragmatic AI roadmap aligned to ROI, infrastructure reality, and enterprise risk tolerance.',
  },
  {
    id: 'architecture',
    title: 'Production architecture',
    description:
      'Resilient cloud, data, and DevOps foundations engineered for real workloads, not pilot demonstrations.',
  },
  {
    id: 'compounding',
    title: 'Continuous compounding',
    description:
      'Iterative delivery practices that embed AI governance, security, and cost efficiency into daily operations.',
  },
];

export function AboutSection({ onNavigate }: AboutSectionProps) {
  const [activePair, setActivePair] = useState<number>(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const interval = setInterval(() => {
      setActivePair((prev) => (prev + 1) % REALITY_ITEMS.length);
    }, 1000);
    return () => clearInterval(interval);
  }, [prefersReduced]);

  const handleSisterBrandClick = (_brand: 'ritvam' | 'gpumonk', url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      {/* Primary About Section (White) */}
      <section id="about" className="py-20 sm:py-28 bg-white text-black border-t border-black/10">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          {/* Editorial Header & Mission Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pb-16 border-b border-black/10">
            {/* Left Column: Firm Identity & Scope */}
            <Reveal className="lg:col-span-5 text-left">
              <p className="eyebrow text-black">About Clarity2Cloud</p>
              <AnimatedText
                as="h2"
                lines={[
                  { text: 'Enterprise AI consulting' },
                  { text: 'built for production.' },
                ]}
                className="display mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.1] text-black"
              />
              <p className="mt-5 text-lg sm:text-[1.2rem] leading-relaxed text-black/85">
                Clarity2Cloud Technology Pvt Ltd is an AI consulting firm headquartered in India. We help
                organizations plan, architect, and operationalize artificial intelligence across cloud,
                data, and security environments — engineered to make AI practical, measurable, and
                scalable.
              </p>
            </Reveal>

            {/* Right Column: Mission Definition Card */}
            <Reveal delay={0.08} className="lg:col-span-7 flex">
              <InteractiveCard className="rounded-3xl border border-black/15 bg-zinc-50 p-7 sm:p-9 hover:border-black/40 hover:shadow-[0_20px_48px_-28px_rgba(0,0,0,0.12)] transition-colors flex flex-col justify-between">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
                >
                  <img
                    src="/assets/aistudio/clarity_8794722e.webp"
                    alt=""
                    className="h-full w-full object-cover object-center grayscale brightness-150 contrast-125 opacity-[0.18] select-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-zinc-50/80 via-zinc-50/50 to-zinc-50/30" />
                </div>

                <div className="relative z-10">
                  <h3 className="display text-xl sm:text-2xl font-semibold text-black leading-snug">
                    What is Clarity2Cloud?
                  </h3>
                  <p className="mt-3.5 text-base sm:text-[17px] leading-relaxed text-zinc-700">
                    Clarity2Cloud Technology Pvt Ltd is an enterprise AI consulting practice that helps
                    organizations move from isolated experiments to production AI systems. Our teams
                    advise on and deliver Sovereign Intelligence, Elastic Infrastructure, Defensive AI,
                    and AI First DevOps.
                  </p>
                </div>

                {/* Core Practice Pillars Badges */}
                <div className="relative z-10 mt-8 pt-6 border-t border-black/10">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-black/60 font-semibold mb-3">
                    Practice Capabilities:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Sovereign Intelligence',
                      'Elastic Infrastructure',
                      'Defensive AI',
                      'AI First DevOps',
                    ].map((pillar, idx) => (
                      <motion.span
                        key={pillar}
                        initial={prefersReduced ? false : { opacity: 0, y: 10, scale: 0.94 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, amount: 'some' }}
                        transition={{ duration: 0.4, delay: 0.12 + idx * 0.055, ease: VERITY_EASE }}
                        whileHover={prefersReduced ? undefined : { y: -2, scale: 1.04 }}
                        whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                        className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-3.5 py-1.5 text-xs font-medium text-black shadow-xs hover:border-black/40 transition-colors cursor-default"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-black" />
                        {pillar}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </InteractiveCard>
            </Reveal>
          </div>

          {/* The Reality & Our Approach: Split Dark vs. Vibrant Contrast Framework */}
          <div className="mt-20">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-4 border-b border-black/10">
                <div className="text-left">
                  <p className="eyebrow text-black">The AI Execution Gap</p>
                  <AnimatedText
                    as="h3"
                    lines={[{ text: 'From isolated AI experiments to production scale.' }]}
                    className="display mt-2 text-2xl sm:text-3xl font-semibold text-black"
                  />
                </div>
                <p className="text-base text-zinc-600 max-w-md text-left md:text-right leading-relaxed">
                  Hover any challenge on the left to see how our consulting methodology closes the
                  execution gap.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="grid grid-cols-1 lg:grid-cols-2 rounded-3xl overflow-hidden border border-black/15 shadow-[0_28px_64px_-32px_rgba(0,0,0,0.16)]">
                {/* Left Panel: The Reality (Solid Black + 3 Staggered Dashed Cards) */}
                <div className="relative overflow-hidden bg-black text-white px-6 py-12 sm:px-10 sm:py-14 flex flex-col justify-between">
                  {/* Centered Reality Heading */}
                  <div className="relative z-10 text-center max-w-md mx-auto">
                    <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-semibold">
                      <AlertCircle className="w-3.5 h-3.5 text-[#f8f8f8] shrink-0" />
                      <span className="text-[#f4f4f4]">The Reality</span>
                    </div>
                    <h4 className="display mt-2.5 text-2xl sm:text-[1.95rem] font-semibold tracking-tight leading-[1.15] text-white [text-wrap:balance]">
                      The gap between AI ambition and execution.
                    </h4>
                  </div>

                  {/* Staggered Dashed Reality Stack */}
                  <div className="relative z-10 my-auto pt-10 pb-2 flex flex-col gap-4">
                    {REALITY_ITEMS.map((item, idx) => {
                      const isActive = activePair === item.pairIndex;
                      return (
                        <motion.button
                          key={item.id}
                          type="button"
                          initial={prefersReduced ? false : { opacity: 0, x: -18 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, amount: 'some' }}
                          transition={{ duration: 0.45, delay: 0.08 + idx * 0.07, ease: VERITY_EASE }}
                          whileHover={prefersReduced ? undefined : { x: 6 }}
                          whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                          onMouseEnter={() => setActivePair(item.pairIndex)}
                          onFocus={() => setActivePair(item.pairIndex)}
                          onClick={() => setActivePair(item.pairIndex)}
                          className={`group flex items-center justify-between gap-3 rounded-xl border border-dashed px-4 py-3.5 text-left transition-colors duration-200 cursor-pointer ${
                            item.offsetClass
                          } ${
                            isActive
                              ? 'border-white/85 bg-zinc-900 shadow-[0_12px_28px_-14px_rgba(255,255,255,0.16)]'
                              : 'border-white/20 bg-zinc-950 hover:border-white/80'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <motion.span
                              animate={
                                !prefersReduced && isActive ? { scale: [1, 1.18, 1] } : { scale: 1 }
                              }
                              transition={{ duration: 0.35 }}
                              className="flex shrink-0 items-center justify-center"
                            >
                              <AlertCircle className="w-4 h-4 text-[#9f9fa9]" />
                            </motion.span>
                            <div className="min-w-0">
                              <p className="text-base font-medium text-white truncate">
                                {item.title}
                              </p>
                              <p className="text-sm text-zinc-400 truncate">{item.detail}</p>
                            </div>
                          </div>
                          <span className="font-mono text-[11px] text-zinc-400 shrink-0 tnum">
                            {item.tag}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* Right Panel: Our Approach (Consistent Cool Grey + Dotted Horizon + Active Single Approach Card) */}
                <div className="relative overflow-hidden bg-zinc-100 text-black px-6 py-12 sm:px-10 sm:py-14 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-black/10">
                  {/* Centered Approach Heading */}
                  <div className="relative z-10 text-center max-w-md mx-auto">
                    <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#000000] font-semibold">
                      <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#000000] bg-[#F2F2F3] text-[#000000]">
                        <Check className="w-2.5 h-2.5 text-[#000000] shrink-0" />
                      </span>
                      <span className="text-[#000000]">Our Approach</span>
                    </div>
                    <h4 className="display mt-2.5 text-2xl sm:text-[1.95rem] font-semibold tracking-tight leading-[1.15] text-black [text-wrap:balance]">
                      How we close the AI execution gap.
                    </h4>
                  </div>

                  {/* Dotted Horizon Baseline + Active Approach Card */}
                  <div className="relative z-10 my-auto pt-10 pb-2 flex flex-col items-center justify-center">
                    <div className="relative w-full flex items-center justify-center">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-[-2.5rem] top-1/2 -translate-y-1/2 border-t-2 border-dotted border-black/15"
                      />

                      <div className="relative z-10 w-full max-w-md grid">
                        {APPROACH_ITEMS.map((item, idx) => (
                          <div
                            key={`sizer-${item.id}`}
                            aria-hidden="true"
                            className="col-start-1 row-start-1 invisible pointer-events-none rounded-2xl border border-transparent p-6 sm:p-7 text-left"
                          >
                            <div className="flex items-center justify-between gap-3">
                              <div className="inline-flex items-center gap-2.5 shrink-0">
                                <span className="h-7 w-7 shrink-0" />
                                <span className="font-mono text-xs uppercase tracking-wider font-semibold whitespace-nowrap">
                                  0{idx + 1} · Resolution
                                </span>
                              </div>
                              <span className="text-xs font-medium truncate">
                                {REALITY_ITEMS[idx]?.title}
                              </span>
                            </div>

                            <h5 className="display mt-5 text-xl sm:text-2xl font-semibold leading-snug">
                              {item.title}
                            </h5>
                            <p className="mt-2.5 text-base sm:text-[17px] leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                        ))}

                        <div className="col-start-1 row-start-1 flex">
                          <AnimatePresence mode="wait">
                            <motion.div
                              key={APPROACH_ITEMS[activePair].id}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -8 }}
                              transition={{ duration: 0.2, ease: VERITY_EASE }}
                              className="w-full h-full flex flex-col justify-between rounded-2xl border border-black/15 bg-white/95 p-6 sm:p-7 shadow-[0_18px_40px_-28px_rgba(0,0,0,0.16)] backdrop-blur-xs text-left"
                            >
                              <div className="flex items-center justify-between gap-3">
                                <div className="inline-flex items-center gap-2.5 shrink-0">
                                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-0 border-[#f7f7f7] bg-[#ffffff]">
                                    <Check className="w-4 h-4 text-[#000000] shrink-0" />
                                  </span>
                                  <span className="font-mono text-xs uppercase tracking-wider text-[#000000] font-semibold whitespace-nowrap">
                                    0{activePair + 1} · Resolution
                                  </span>
                                </div>
                                <span className="text-xs text-zinc-500 font-medium truncate">
                                  {REALITY_ITEMS[activePair]?.title}
                                </span>
                              </div>

                              <div>
                                <h5 className="display mt-5 text-xl sm:text-2xl font-semibold text-black leading-snug">
                                  {APPROACH_ITEMS[activePair].title}
                                </h5>
                                <p className="mt-2.5 text-base sm:text-[17px] leading-relaxed text-zinc-600">
                                  {APPROACH_ITEMS[activePair].description}
                                </p>
                              </div>
                            </motion.div>
                          </AnimatePresence>
                        </div>
                      </div>
                    </div>

                    {/* Interactive Step Indicator Controls */}
                    <div className="mt-6 flex items-center gap-2">
                      {APPROACH_ITEMS.map((item, idx) => {
                        const isCurrent = activePair === idx;
                        return (
                          <motion.button
                            key={item.id}
                            type="button"
                            whileHover={prefersReduced ? undefined : { y: -1 }}
                            whileTap={prefersReduced ? undefined : { scale: 0.94 }}
                            onClick={() => setActivePair(idx)}
                            onMouseEnter={() => setActivePair(idx)}
                            className={`relative px-3.5 py-1.5 rounded-lg font-mono text-xs transition-colors cursor-pointer ${
                              isCurrent
                                ? 'text-white font-semibold'
                                : 'bg-white/80 text-zinc-600 border border-black/10 hover:border-black/30 hover:text-black'
                            }`}
                          >
                            {isCurrent && (
                              <motion.span
                                layoutId="approach-step-pill"
                                transition={VERITY_SPRING}
                                className="absolute inset-0 rounded-lg bg-black"
                              />
                            )}
                            <span className="relative z-10">0{idx + 1}</span>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Companies (Sister-brand block) (Black) */}
      <section className="relative overflow-hidden py-20 sm:py-28 bg-black text-white border-t border-white/15">
        <BlackWaveBackdrop />
        <div className="relative mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/15">
              <div className="max-w-2xl text-left">
                <p className="eyebrow text-white">Our Companies</p>
                <AnimatedText
                  as="h3"
                  lines={[{ text: 'Specialised software & infrastructure for enterprise AI.' }]}
                  className="display mt-2 text-2xl sm:text-3xl lg:text-4xl font-semibold text-white"
                />
                <p className="mt-3 text-base sm:text-lg text-zinc-300 leading-relaxed">
                  Alongside our consulting practice, our sister companies provide specialized software and
                  infrastructure for enterprise AI:
                </p>
              </div>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 self-start lg:self-end">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Clarity2Cloud Ecosystem</span>
              </div>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Ritvam Card */}
            <Reveal delay={0.05} className="flex">
              <InteractiveCard
                onClick={() => handleSisterBrandClick('ritvam', 'https://ritvam.ai')}
                className="relative overflow-hidden flex flex-col justify-between w-full rounded-3xl border border-white/20 bg-black p-8 sm:p-10 hover:border-white/45 transition-colors cursor-pointer group text-left"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
                >
                  <img
                    src="/assets/aistudio/Ritvam-_46280299.png"
                    alt=""
                    className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 h-[88%] w-auto max-w-[65%] object-contain opacity-[0.18] transition-opacity duration-300 group-hover:opacity-[0.26] select-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-transparent" />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3">
                    <AnimatedIconBadge className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-black">
                      <ShieldCheck className="w-5 h-5 text-white" />
                    </AnimatedIconBadge>
                    <a
                      href="https://ritvam.ai"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="font-mono text-xs text-white flex items-center gap-1 hover:underline group-hover:underline"
                    >
                      Ritvam.ai <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <h3 className="display mt-6 text-2xl font-semibold text-white">Ritvam</h3>
                  <p className="mt-3 text-base sm:text-[17px] leading-relaxed text-zinc-300">
                    A sovereign AI control plane built by Clarity2Cloud Inc. for enterprise AI
                    governance, inference, and deployment.
                  </p>
                </div>
                <div className="relative z-10 mt-8 pt-6 border-t border-white/20 flex items-center justify-between text-xs text-white">
                  <span className="font-mono">Explore Governance Plane</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </InteractiveCard>
            </Reveal>

            {/* GPUMonk Card */}
            <Reveal delay={0.1} className="flex">
              <InteractiveCard
                onClick={() => handleSisterBrandClick('gpumonk', 'https://gpumonk.com')}
                className="relative overflow-hidden flex flex-col justify-between w-full rounded-3xl border border-white/20 bg-black p-8 sm:p-10 hover:border-white/45 transition-colors cursor-pointer group text-left"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
                >
                  <img
                    src="/assets/aistudio/GPUMonk_003579bb.webp"
                    alt=""
                    className="absolute right-4 sm:right-8 bottom-0 h-[92%] w-auto max-w-[65%] object-contain object-bottom opacity-[0.22] transition-opacity duration-300 group-hover:opacity-[0.30] select-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/45 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3">
                    <AnimatedIconBadge className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-black">
                      <Server className="w-5 h-5 text-white" />
                    </AnimatedIconBadge>
                    <span className="font-mono text-xs text-white flex items-center gap-1 group-hover:underline">
                      gpumonk.com <ExternalLink className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <h3 className="display mt-6 text-2xl font-semibold text-white">GPUMonk</h3>
                  <p className="mt-3 text-base sm:text-[17px] leading-relaxed text-zinc-300">
                    Dedicated AI infrastructure providing enterprise GPU hardware supply and
                    GPU-as-a-Service (GPUaaS).
                  </p>
                </div>
                <div className="relative z-10 mt-8 pt-6 border-t border-white/20 flex items-center justify-between text-xs text-white">
                  <span className="font-mono">Explore Hardware &amp; GPUaaS</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </InteractiveCard>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

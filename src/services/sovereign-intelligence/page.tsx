import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowRight, Cpu, Layers, ShieldCheck, TrendingUp } from 'lucide-react';
import { PageRoute } from '../../data/verityData';
import { PartnerGlyph } from '../../components/PartnerGlyphs';
import {
  AnimatedText,
  InteractiveCard,
  Reveal,
  RollingButton,
  VERITY_EASE,
} from '../../components/MotionPrimitives';

interface SovereignIntelligencePageProps {
  onNavigate?: (page: PageRoute, sectionId?: string) => void;
}

const PILLAR_HIGHLIGHTS = [
  {
    num: '01',
    title: 'Production-Grade AI',
    description: 'Systems designed for real-world deployment, not demos',
    icon: Cpu,
  },
  {
    num: '02',
    title: 'Risk & Governance',
    description: 'Built-in compliance, security, and data governance',
    icon: ShieldCheck,
  },
  {
    num: '03',
    title: 'Measurable Value',
    description: 'AI that delivers tangible business outcomes',
    icon: TrendingUp,
  },
  {
    num: '04',
    title: 'Enterprise Scale',
    description: 'Architecture designed for growth and reliability',
    icon: Layers,
  },
];

interface CapabilitySolution {
  partnerId: string;
  partnerName: string;
  title: string;
  description: string;
}

interface CapabilityCard {
  num: string;
  title: string;
  summary: string;
  solutions: CapabilitySolution[];
}

const CAPABILITY_CARDS: CapabilityCard[] = [
  {
    num: '01',
    title: 'Foundation & Model Strategy',
    summary:
      'Select, evaluate, and deploy the right models based on performance, cost, and compliance.',
    solutions: [
      {
        partnerId: 'huggingface',
        partnerName: 'Hugging Face',
        title: 'Model Selection & Benchmarking',
        description: 'Compare open and commercial models against enterprise criteria.',
      },
      {
        partnerId: 'anthropic',
        partnerName: 'Anthropic',
        title: 'Multi-Model Orchestration',
        description:
          'Route, fall back, and govern across Gemini, Anthropic, and open models.',
      },
    ],
  },
  {
    num: '02',
    title: 'Enterprise AI Deployment',
    summary:
      'Productionize AI systems with scalability, governance, and reliability built in.',
    solutions: [
      {
        partnerId: 'databricks',
        partnerName: 'Databricks',
        title: 'LLM Application Development & Deployment',
        description: 'End-to-end build and rollout of governed LLM applications.',
      },
      {
        partnerId: 'databricks',
        partnerName: 'Databricks',
        title: 'Retrieval-Augmented Generation (RAG) Systems',
        description: 'Grounded, source-cited generation over enterprise data.',
      },
    ],
  },
  {
    num: '03',
    title: 'Data Governance for AI',
    summary: 'Ensure training and inference data stays secure, compliant, and traceable.',
    solutions: [
      {
        partnerId: 'databricks',
        partnerName: 'Databricks',
        title: 'Data Lineage & Governance for AI Pipelines',
        description:
          'Lineage, cataloging, and policy enforcement across AI data flows.',
      },
    ],
  },
];

function PillarScrollCard({
  item,
  index,
  isActive,
  onEnterView,
  prefersReduced,
}: {
  item: (typeof PILLAR_HIGHLIGHTS)[number];
  index: number;
  isActive: boolean;
  onEnterView: (idx: number) => void;
  prefersReduced: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const inCenter = useInView(cardRef, { amount: 0.55 });

  useEffect(() => {
    if (inCenter) {
      onEnterView(index);
    }
  }, [inCenter, index, onEnterView]);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start 94%', 'center 62%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 420,
    damping: 40,
    restDelta: 0.001,
  });

  const scale = useTransform(smoothProgress, [0, 1], [0.94, 1]);
  const y = useTransform(smoothProgress, [0, 1], [28, 0]);
  const opacity = useTransform(smoothProgress, [0, 0.35, 1], [0.45, 0.85, 1]);

  const Icon = item.icon;

  return (
    <motion.div
      ref={cardRef}
      style={
        prefersReduced
          ? undefined
          : {
              scale,
              y,
              opacity,
              willChange: 'transform, opacity',
            }
      }
    >
      <InteractiveCard
        className={`rounded-3xl border p-7 sm:p-9 transition-all duration-300 ${
          isActive
            ? 'bg-white border-black/35 shadow-[0_24px_54px_-24px_rgba(0,0,0,0.16)]'
            : 'bg-white/85 border-black/12 shadow-none hover:border-black/30'
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-black/12 bg-zinc-50 text-black">
            <Icon className="w-5 h-5" />
          </div>
          <span className="font-mono text-xs font-medium text-zinc-500 tnum">
            {item.num}
          </span>
        </div>

        <h3 className="display mt-6 text-xl sm:text-2xl font-semibold text-black leading-snug">
          {item.title}
        </h3>
        <p className="mt-2.5 text-base sm:text-[17px] leading-relaxed text-zinc-700">
          {item.description}
        </p>
      </InteractiveCard>
    </motion.div>
  );
}

export default function SovereignIntelligencePage({
  onNavigate,
}: SovereignIntelligencePageProps) {
  const prefersReduced = useReducedMotion();
  const [activePillarIndex, setActivePillarIndex] = useState(0);
  const [activeCapIndex, setActiveCapIndex] = useState(0);

  useEffect(() => {
    document.title = 'Sovereign Intelligence | Clarity2Cloud Technology';
  }, []);

  return (
    <div className="bg-white text-black">
      {/* Section 1: Redesigned Architectural Hero */}
      <section className="relative overflow-hidden bg-black text-white min-h-[92vh] flex flex-col justify-between pt-32 pb-12 sm:pt-40 sm:pb-16">
        {/* Architectural Obsidian Backdrop */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden bg-zinc-950">
          <img
            src="/src/assets/images/sovereign_intelligence_hero_1797488250205.jpg"
            alt="Obsidian smoked glass and brushed titanium sovereign compute monoliths"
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
              className="font-mono text-xs sm:text-[13px] tracking-[0.14em] uppercase text-zinc-400 mb-5"
            >
              Layer 1 · AI Core
            </motion.p>

            <AnimatedText
              as="h1"
              immediate
              delay={0.05}
              lines={[
                { text: 'Sovereign Intelligence for' },
                { text: 'Enterprise AI Systems' },
              ]}
              className="display text-[clamp(2.5rem,5.4vw,4.5rem)] font-semibold leading-[1.03] text-white [text-wrap:balance]"
            />

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: VERITY_EASE }}
              className="mt-6 max-w-2xl text-lg sm:text-[21px] font-medium leading-snug text-zinc-100 [text-wrap:balance]"
            >
              Trusted, governed AI models engineered for enterprise production.
            </motion.p>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: VERITY_EASE }}
              className="mt-3.5 max-w-xl text-base sm:text-[17px] leading-relaxed text-zinc-300"
            >
              Choose, deploy, and govern commercial or open models aligned to business risk,
              compliance, and production infrastructure.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: VERITY_EASE }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <RollingButton
                variant="inverse"
                onClick={() => onNavigate?.('brief')}
                icon={<ArrowRight className="w-4 h-4" />}
                className="!text-[15px] sm:!text-base !px-6 !py-3 !min-h-[48px]"
              >
                Speak to Our AI Experts
              </RollingButton>
            </motion.div>
          </div>
        </div>

        {/* Bottom Architectural Anchor Strip */}
        <div className="relative z-10 mx-auto max-w-[1200px] w-full px-5 sm:px-6 lg:px-8 pt-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 pt-6 border-t border-white/15 text-left">
            {[
              { num: '01', label: 'Commercial & Open Foundation Models' },
              { num: '02', label: 'Data Residency & Policy Governance' },
              { num: '03', label: 'Production VPC & Air-Gapped Control' },
            ].map((spec) => (
              <div key={spec.num} className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-zinc-500 tnum">{spec.num}</span>
                <span className="text-sm font-medium text-zinc-200">{spec.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Sovereign Intelligence Anchor Definition */}
      <section className="py-16 sm:py-20 bg-white text-black border-t border-black/10">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center text-left">
              <div className="lg:col-span-4">
                <p className="eyebrow text-zinc-500">Core Principle</p>
                <h2 className="display mt-2 text-2xl sm:text-3xl font-semibold text-black">
                  Sovereign Intelligence
                </h2>
              </div>
              <div className="lg:col-span-8 lg:border-l lg:border-black/10 lg:pl-12">
                <p className="text-xl sm:text-2xl lg:text-[1.7rem] font-medium leading-[1.38] text-zinc-900 [text-wrap:balance]">
                  Enterprise AI operated within a controlled environment, ensuring ownership of
                  data, governance, and oversight.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 3: Left Pinned / Right Scrolling 4-Box Pillar Breakdown */}
      <section className="py-20 sm:py-28 bg-zinc-50/70 text-black border-t border-black/10">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start text-left">
            {/* Left Pinned Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <p className="eyebrow text-black">What This Pillar Stands For</p>
              <AnimatedText
                as="h2"
                lines={[
                  { text: 'Production-Grade AI' },
                  { text: 'Models for the Enterprise' },
                ]}
                className="display mt-3 text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.06] text-black [text-wrap:balance]"
              />

              <p className="mt-5 text-lg font-medium leading-relaxed text-black">
                AI is not a demo or an experiment — it is a production system.
              </p>
              <p className="mt-3.5 text-base leading-relaxed text-zinc-700">
                We design, deploy, and govern enterprise AI from foundation models to end-to-end
                workflows — pairing the right models with the infrastructure, security, and
                operations needed for measurable business value.
              </p>

              {/* Quiet Step Index synced with right scroll boxes */}
              <div className="mt-8 pt-6 border-t border-black/10 hidden lg:flex items-center gap-3">
                {PILLAR_HIGHLIGHTS.map((step, idx) => {
                  const active = activePillarIndex === idx;
                  return (
                    <div
                      key={step.num}
                      className={`h-1 rounded-full transition-all duration-300 ${
                        active ? 'w-10 bg-black' : 'w-4 bg-black/15'
                      }`}
                    />
                  );
                })}
                <span className="ml-auto font-mono text-xs text-zinc-500 tnum">
                  0{activePillarIndex + 1} / 0{PILLAR_HIGHLIGHTS.length}
                </span>
              </div>
            </div>

            {/* Right Scrolling 4-Box Column */}
            <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
              {PILLAR_HIGHLIGHTS.map((item, idx) => (
                <PillarScrollCard
                  key={item.num}
                  item={item}
                  index={idx}
                  isActive={activePillarIndex === idx}
                  onEnterView={setActivePillarIndex}
                  prefersReduced={!!prefersReduced}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Capabilities & Solutions — Hover-Expanding 3-Card Showcase */}
      <section className="py-20 sm:py-28 bg-white text-black border-t border-black/10">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-12 border-b border-black/10 text-left">
              <div className="lg:col-span-7">
                <p className="eyebrow text-black">Capabilities &amp; Solutions</p>
                <AnimatedText
                  as="h2"
                  lines={[
                    { text: 'Sovereign Intelligence in Practice' },
                    { text: 'Models, Governance & Operations' },
                  ]}
                  className="display mt-3 text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.06] text-black [text-wrap:balance]"
                />
              </div>
              <div className="lg:col-span-5">
                <p className="text-base sm:text-lg leading-relaxed text-zinc-700">
                  Each capability maps to partner-backed deployment solutions — pair with our AI
                  infrastructure and security layers for full coverage.
                </p>
              </div>
            </div>
          </Reveal>

          {/* 3-Card Horizontal Hover Accordion */}
          <div className="mt-12 flex flex-col lg:flex-row gap-4 lg:h-[452px]">
            {CAPABILITY_CARDS.map((card, idx) => {
              const isExpanded = activeCapIndex === idx;
              return (
                <div
                  key={card.num}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isExpanded}
                  onMouseEnter={() => setActiveCapIndex(idx)}
                  onFocus={() => setActiveCapIndex(idx)}
                  onClick={() => setActiveCapIndex(idx)}
                  className={`group relative overflow-hidden rounded-3xl border text-left cursor-pointer transition-[flex-grow,background-color,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[flex-grow] flex flex-col p-6 sm:p-7 ${
                    isExpanded
                      ? 'lg:basis-0 lg:grow-[2.5] bg-black text-white border-black shadow-[0_24px_56px_-24px_rgba(0,0,0,0.32)]'
                      : 'lg:basis-0 lg:grow bg-zinc-50 text-black border-black/12 hover:border-black/35 hover:bg-zinc-100/75'
                  }`}
                >
                  {/* Top Header */}
                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-xs font-semibold tnum transition-colors duration-300 ${
                          isExpanded ? 'text-zinc-400' : 'text-zinc-500'
                        }`}
                      >
                        {card.num}
                      </span>
                      <span
                        className={`font-mono text-[11px] tracking-wider whitespace-nowrap transition-colors duration-300 ${
                          isExpanded ? 'text-zinc-400' : 'text-zinc-500'
                        }`}
                      >
                        {card.solutions.length}{' '}
                        {card.solutions.length === 1 ? 'Solution' : 'Solutions'}
                      </span>
                    </div>

                    <h3
                      className={`display mt-4 font-semibold leading-snug transition-colors duration-300 ${
                        isExpanded
                          ? 'text-2xl sm:text-[1.6rem] text-white'
                          : 'text-lg sm:text-[1.25rem] text-black'
                      }`}
                    >
                      {card.title}
                    </h3>

                    <p
                      className={`mt-2.5 leading-relaxed transition-colors duration-300 ${
                        isExpanded
                          ? 'text-sm sm:text-[15px] text-zinc-300 max-w-xl'
                          : 'text-sm text-zinc-600 line-clamp-3'
                      }`}
                    >
                      {card.summary}
                    </p>
                  </div>

                  {/* Stabilized Bottom Zone (fixed width on lg prevents height jump & text reflow) */}
                  <div className="relative mt-auto lg:flex-1">
                    {/* Collapsed Cue */}
                    <div
                      className={`pt-4 border-t border-black/10 items-center justify-between text-xs font-medium text-zinc-700 transition-opacity duration-200 lg:absolute lg:inset-x-0 lg:bottom-0 ${
                        isExpanded
                          ? 'hidden lg:flex lg:opacity-0 lg:pointer-events-none'
                          : 'mt-8 lg:mt-0 flex lg:opacity-100 lg:delay-150'
                      }`}
                    >
                      <span>Explore solutions</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </div>

                    {/* Expanded Solutions Panel */}
                    <div
                      className={`pt-5 border-t border-white/15 grid-cols-1 gap-2.5 lg:absolute lg:inset-x-0 lg:bottom-0 lg:w-[460px] xl:w-[554px] transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isExpanded
                          ? 'mt-6 lg:mt-0 grid opacity-100 translate-y-0 lg:delay-100'
                          : 'hidden lg:grid lg:opacity-0 lg:translate-y-2 lg:pointer-events-none'
                      }`}
                    >
                      {card.solutions.map((sol) => (
                        <div
                          key={sol.title}
                          className="flex items-start gap-3.5 rounded-2xl border border-white/12 bg-white/[0.06] p-3.5 sm:p-4"
                        >
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-xs">
                            <PartnerGlyph id={sol.partnerId} className="w-5 h-5" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                              <h4 className="font-display text-sm sm:text-[15px] font-semibold text-white leading-snug">
                                {sol.title}
                              </h4>
                              <span className="text-xs text-zinc-400 whitespace-nowrap">
                                · with {sol.partnerName}
                              </span>
                            </div>
                            <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-zinc-300">
                              {sol.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

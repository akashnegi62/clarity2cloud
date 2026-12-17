import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { Activity, ArrowRight, ArrowUpRight, Cpu, Globe, Layers } from 'lucide-react';
import { PageRoute } from '../../data/verityData';
import { PartnerGlyph } from '../../components/PartnerGlyphs';
import {
  AnimatedText,
  InteractiveCard,
  Reveal,
  RollingButton,
  VERITY_EASE,
} from '../../components/MotionPrimitives';

interface ElasticInfrastructurePageProps {
  onNavigate?: (page: PageRoute, sectionId?: string) => void;
}

const INFRA_SPECS = [
  { num: '01', label: 'Local & Sovereign GPU Compute' },
  { num: '02', label: 'Hybrid & Multi-Cloud Elasticity' },
  { num: '03', label: 'Automated & Observable Operations' },
];

const LAYER_HIGHLIGHTS = [
  {
    num: '01',
    title: 'AI-Optimized Compute',
    description: 'GPU, serverless, and sovereign clouds tuned for AI workloads',
    icon: Cpu,
  },
  {
    num: '02',
    title: 'Hybrid by Design',
    description: 'On-prem, edge, and multi-cloud working as one platform',
    icon: Layers,
  },
  {
    num: '03',
    title: 'Hyperscale Ready',
    description: 'AWS, Azure, and GCP architectures for global AI systems',
    icon: Globe,
  },
  {
    num: '04',
    title: 'Observable & Efficient',
    description: 'Performance, cost, and reliability built into the stack',
    icon: Activity,
  },
];

interface CapabilitySolution {
  partnerId: string;
  partnerAttribution?: string;
  title: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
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
    title: 'AI Compute & Workload Orchestration',
    summary:
      'Design and orchestrate compute tuned for AI across GPUs, containers, and distributed systems.',
    solutions: [
      {
        partnerId: 'nvidia',
        partnerAttribution: '· with NVIDIA',
        title: 'GPU Infrastructure & Acceleration',
        description: 'High-performance GPU clusters tuned for training and inference.',
        ctaLabel: 'Need dedicated GPUs? Visit GPUMonk',
        ctaHref: 'https://gpumonk.com',
      },
      {
        partnerId: 'modal',
        partnerAttribution: '· with Modal',
        title: 'Serverless AI Workloads & Inference',
        description: 'On-demand, autoscaling inference without managing servers.',
      },
      {
        partnerId: 'neysa',
        partnerAttribution: '· with Neysa',
        title: 'Sovereign AI Cloud Deployment',
        description: 'Region-bound, compliant AI clouds for regulated workloads.',
      },
    ],
  },
  {
    num: '02',
    title: 'Hybrid & Distributed AI Infrastructure',
    summary:
      'Build hybrid environments balancing cost, control, and scale across on-prem and cloud.',
    solutions: [
      {
        partnerId: 'dell',
        partnerAttribution: '· with Dell',
        title: 'On-Prem AI Infrastructure (Edge + Data Center)',
        description: 'Edge and data center stacks engineered for AI workloads.',
      },
      {
        partnerId: 'cisco',
        partnerAttribution: '· with Cisco',
        title: 'Secure Network & Data Center Fabric',
        description: 'High-throughput, secure fabric connecting AI infrastructure.',
      },
    ],
  },
  {
    num: '03',
    title: 'Scalable Cloud Platforms for AI',
    summary:
      'Enable global AI systems on hyperscale cloud platforms with optimized architecture.',
    solutions: [
      {
        partnerId: 'aws',
        partnerAttribution: '· with AWS',
        title: 'AI Workloads on AWS',
        description: 'Architected for SageMaker, Bedrock, and EKS-based AI services.',
      },
      {
        partnerId: 'azure',
        partnerAttribution: '· with Azure',
        title: 'AI Workloads on Azure',
        description: 'Azure ML, AKS, and Azure OpenAI-ready reference architectures.',
      },
      {
        partnerId: 'gcp',
        partnerAttribution: '· with Google Cloud',
        title: 'AI Workloads on Google Cloud',
        description: 'Vertex AI, GKE, and TPU-optimized deployments.',
      },
    ],
  },
  {
    num: '04',
    title: 'AI Infrastructure Observability & Optimization',
    summary:
      'Guarantee stack-wide performance, cost efficiency, and reliability for production AI.',
    solutions: [
      {
        partnerId: 'openobserve',
        partnerAttribution: '· with OpenObserve',
        title: 'Infrastructure Monitoring & Performance Optimization',
        description: 'Unified telemetry across GPUs, nodes, and AI services.',
      },
      {
        partnerId: 'thq',
        partnerAttribution: '· by THQ',
        title: 'Cost Optimization for AI Workloads',
        description: 'FinOps for AI: right-sizing, scheduling, and spend governance.',
      },
    ],
  },
];

function LayerScrollCard({
  item,
  index,
  isActive,
  onEnterView,
  prefersReduced,
}: {
  item: (typeof LAYER_HIGHLIGHTS)[number];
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

export default function ElasticInfrastructurePage({
  onNavigate,
}: ElasticInfrastructurePageProps) {
  const prefersReduced = useReducedMotion();
  const [activeLayerIndex, setActiveLayerIndex] = useState(0);
  const [activeCapIndex, setActiveCapIndex] = useState(0);

  useEffect(() => {
    document.title = 'Elastic AI Infrastructure | Clarity2Cloud Technology';
  }, []);

  return (
    <div className="bg-white text-black">
      {/* Section 1: Architectural Hero */}
      <section className="relative overflow-hidden bg-black text-white min-h-[92vh] flex flex-col justify-between pt-32 pb-12 sm:pt-40 sm:pb-16">
        {/* Architectural Compute Backdrop with measured contrast scrims */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden bg-zinc-950"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_40%,rgba(255,255,255,0.08),transparent_60%)]" />
          <img
            src="/src/assets/images/elastic_infrastructure_hero_1797488485765.jpg"
            alt="Modular anodized black titanium GPU compute racks and precision aluminum cooling louvers in a monochrome data corridor"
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
              Layer 2 · Infrastructure Layer
            </motion.p>

            <AnimatedText
              as="h1"
              immediate
              delay={0.05}
              lines={[
                { text: 'Elastic AI Infrastructure for' },
                { text: 'Enterprise AI Workloads' },
              ]}
              className="display text-[clamp(2.35rem,5.2vw,4.35rem)] font-semibold leading-[1.03] text-white [text-wrap:balance]"
            />

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: VERITY_EASE }}
              className="mt-6 max-w-2xl text-lg sm:text-[21px] font-medium leading-snug text-zinc-100 [text-wrap:balance]"
            >
              Local where it&apos;s cheaper, sovereign where it&apos;s compliant, and global where
              AI needs to scale.
            </motion.p>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: VERITY_EASE }}
              className="mt-3.5 max-w-xl text-base sm:text-[17px] leading-relaxed text-zinc-300"
            >
              We architect and operate secure, observable, automated AI infrastructure across
              hybrid and multi-cloud — built to scale enterprise systems in production.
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
                className="!text-[15px] sm:!text-base !px-6 !py-3 !min-h-[48px] whitespace-nowrap shrink-0"
              >
                Speak to Our Infrastructure Experts
              </RollingButton>
            </motion.div>
          </div>
        </div>

        {/* Bottom Architectural Anchor Strip */}
        <div className="relative z-10 mx-auto max-w-[1200px] w-full px-5 sm:px-6 lg:px-8 pt-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 pt-6 border-t border-white/15 text-left">
            {INFRA_SPECS.map((spec) => (
              <div key={spec.num} className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-zinc-400 tnum">{spec.num}</span>
                <span className="text-sm font-medium text-zinc-200">{spec.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Elastic AI Infrastructure Anchor Definition */}
      <section className="py-16 sm:py-20 bg-white text-black border-t border-black/10">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center text-left">
              <div className="lg:col-span-4">
                <p className="eyebrow text-zinc-500">Definition</p>
                <h2 className="display mt-2 text-2xl sm:text-3xl font-semibold text-black [text-wrap:balance]">
                  What is Elastic AI Infrastructure?
                </h2>
              </div>
              <div className="lg:col-span-8 lg:border-l lg:border-black/10 lg:pl-12">
                <p className="text-xl sm:text-2xl lg:text-[1.65rem] font-medium leading-[1.4] text-zinc-900 [text-wrap:balance]">
                  Compute, networking, and platforms purpose-built for enterprise AI — uniting GPU
                  and serverless compute, hybrid multi-cloud orchestration, sovereign regions, and
                  AI-aware observability to scale without lock-in.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 3: Left Pinned / Right Scrolling 4-Box Layer Breakdown */}
      <section className="py-20 sm:py-28 bg-zinc-50/70 text-black border-t border-black/10">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start text-left">
            {/* Left Pinned Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <p className="eyebrow text-black">What This Layer Stands For</p>
              <AnimatedText
                as="h2"
                lines={[
                  { text: 'How We Power' },
                  { text: 'Enterprise AI Systems' },
                ]}
                className="display mt-3 text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.06] text-black [text-wrap:balance]"
              />

              <p className="mt-5 text-lg font-medium leading-relaxed text-black">
                Elastic AI Infrastructure gives enterprise AI the foundation to run at scale.
              </p>
              <p className="mt-3.5 text-base leading-relaxed text-zinc-700">
                We engineer compute, network, and platform foundations — local where efficient,
                sovereign where compliant, global where scalable — without lock-in or trade-offs
                in performance, cost, or control. Pair with our AI security and operations layers
                for full coverage.
              </p>

              {/* Quiet Step Index synced with right scroll boxes */}
              <div className="mt-8 pt-6 border-t border-black/10 hidden lg:flex items-center gap-3">
                {LAYER_HIGHLIGHTS.map((step, idx) => {
                  const active = activeLayerIndex === idx;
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
                  0{activeLayerIndex + 1} / 0{LAYER_HIGHLIGHTS.length}
                </span>
              </div>
            </div>

            {/* Right Scrolling 4-Box Column */}
            <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
              {LAYER_HIGHLIGHTS.map((item, idx) => (
                <LayerScrollCard
                  key={item.num}
                  item={item}
                  index={idx}
                  isActive={activeLayerIndex === idx}
                  onEnterView={setActiveLayerIndex}
                  prefersReduced={!!prefersReduced}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Capabilities & Solutions — Hover-Expanding 4-Card Showcase */}
      <section className="py-20 sm:py-28 bg-white text-black border-t border-black/10">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-12 border-b border-black/10 text-left">
              <div className="lg:col-span-7">
                <p className="eyebrow text-black">Capabilities &amp; Solutions</p>
                <AnimatedText
                  as="h2"
                  lines={[
                    { text: 'Elastic AI Infrastructure in Practice' },
                    { text: 'Hybrid, Sovereign & Global' },
                  ]}
                  className="display mt-3 text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.06] text-black [text-wrap:balance]"
                />
              </div>
              <div className="lg:col-span-5">
                <p className="text-base sm:text-lg leading-relaxed text-zinc-700">
                  Each capability maps to a partner-backed infrastructure solution — pair with
                  Sovereign Intelligence and AI operations for full coverage.
                </p>
              </div>
            </div>
          </Reveal>

          {/* 4-Card Horizontal Hover Accordion */}
          <div className="mt-12 flex flex-col lg:flex-row gap-4 lg:h-[584px] xl:h-[556px]">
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
                      ? 'lg:basis-0 lg:grow-[3.1] bg-black text-white border-black shadow-[0_24px_56px_-24px_rgba(0,0,0,0.32)]'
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
                        {card.solutions.length} Solutions
                      </span>
                    </div>

                    <h3
                      className={`display mt-3.5 font-semibold leading-snug transition-colors duration-300 ${
                        isExpanded
                          ? 'text-2xl sm:text-[1.5rem] text-white'
                          : 'text-[1.05rem] sm:text-[1.12rem] text-black'
                      }`}
                    >
                      {card.title}
                    </h3>

                    <p
                      className={`mt-2 leading-relaxed transition-colors duration-300 ${
                        isExpanded
                          ? 'text-sm sm:text-[14.5px] text-zinc-300 max-w-xl'
                          : 'text-[13px] text-zinc-600 line-clamp-3'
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
                      className={`pt-4 border-t border-white/15 grid-cols-1 gap-2.5 lg:absolute lg:inset-x-0 lg:bottom-0 lg:w-[410px] xl:w-[495px] transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isExpanded
                          ? 'mt-6 lg:mt-0 grid opacity-100 translate-y-0 lg:delay-100'
                          : 'hidden lg:grid lg:opacity-0 lg:translate-y-2 lg:pointer-events-none'
                      }`}
                    >
                      {card.solutions.map((sol) => (
                        <div
                          key={sol.title}
                          className="flex items-start gap-3.5 rounded-2xl border border-white/12 bg-white/[0.06] p-3.5"
                        >
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white shadow-xs">
                            <PartnerGlyph id={sol.partnerId} className="w-5 h-5" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                              <h4 className="font-display text-sm font-semibold text-white leading-snug">
                                {sol.title}
                              </h4>
                              {sol.partnerAttribution && (
                                <span className="text-xs text-zinc-400 whitespace-nowrap">
                                  {sol.partnerAttribution}
                                </span>
                              )}
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                              {sol.description}
                            </p>
                            {sol.ctaLabel && sol.ctaHref && (
                              <a
                                href={sol.ctaHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-white underline decoration-white/35 underline-offset-4 hover:decoration-white transition-colors"
                              >
                                <span>{sol.ctaLabel}</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </a>
                            )}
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

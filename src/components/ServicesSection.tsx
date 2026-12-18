import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowRight, Cpu, GitBranch, Lock, ShieldCheck } from 'lucide-react';
import { PageRoute } from '../data/verityData';
import {
  AnimatedCounter,
  AnimatedIconBadge,
  AnimatedText,
  InteractiveCard,
  Reveal,
  RollingButton,
  VERITY_EASE,
  VERITY_SPRING,
} from './MotionPrimitives';

interface ServicesSectionProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const PRACTICE_AREAS = [
  {
    id: 'sovereign-intelligence',
    num: '01',
    domain: 'Data Residency & Governance',
    title: 'Sovereign Intelligence',
    description:
      'Design and deploy AI architectures that meet strict data residency, privacy, and regulatory requirements across India, the EU, and global jurisdictions.',
    focusAreas: [
      'Data sovereignty roadmaps',
      'Private LLM architecture',
      'Air-gapped and VPC deployment planning',
      'Compliance readiness',
    ],
    ctaText: 'Explore Sovereign Intelligence',
    targetPage: 'services/sovereign-intelligence' as PageRoute,
    icon: <ShieldCheck className="w-5 h-5 text-black" />,
  },
  {
    id: 'elastic-infrastructure',
    num: '02',
    domain: 'FinOps & Compute Scale',
    title: 'Elastic Infrastructure',
    description:
      'Modernize cloud and hybrid foundations to handle variable AI compute workloads without runaway infrastructure costs.',
    focusAreas: [
      'Cloud architecture modernization',
      'FinOps and compute cost optimization',
      'Data pipeline engineering',
      'Multi-cloud and hybrid readiness',
    ],
    ctaText: 'Explore Elastic Infrastructure',
    targetPage: 'brief' as PageRoute,
    icon: <Cpu className="w-5 h-5 text-black" />,
  },
  {
    id: 'defensive-ai',
    num: '03',
    domain: 'Zero-Trust AI Security',
    title: 'Defensive AI',
    description:
      'Protect enterprise AI models, data pipelines, and applications against prompt injection, data leakage, and adversarial threats.',
    focusAreas: [
      'AI security posture assessments',
      'Guardrail design',
      'Identity and access controls for AI agents',
      'Runtime observability',
    ],
    ctaText: 'Explore Defensive AI',
    targetPage: 'services/defensive-ai' as PageRoute,
    icon: <Lock className="w-5 h-5 text-black" />,
  },
  {
    id: 'ai-first-devops',
    num: '04',
    domain: 'LLMOps & Continuous Delivery',
    title: 'AI First DevOps',
    description:
      'Embed automation, reliability, and continuous delivery into both your software engineering lifecycle and AI model operations.',
    focusAreas: [
      'LLMOps and CI/CD pipelines',
      'Automated evaluation frameworks',
      'Observability',
      'Developer productivity workflows',
    ],
    ctaText: 'Explore AI First DevOps',
    targetPage: 'brief' as PageRoute,
    icon: <GitBranch className="w-5 h-5 text-black" />,
  },
];

const ENGAGEMENT_STEPS = [
  {
    step: '01',
    title: 'Readiness & Architecture Assessment',
    description:
      'Evaluate data maturity, infrastructure constraints, security posture, and high-ROI use cases.',
  },
  {
    step: '02',
    title: 'Reference Architecture & Pilot Delivery',
    description:
      'Build a production-grade foundation designed around your compliance and cost boundaries.',
  },
  {
    step: '03',
    title: 'Operational Handover & Enablement',
    description:
      'Upskill internal engineering teams with documented runbooks, monitoring, and governance workflows.',
  },
];

export function ServicesSection({ onNavigate }: ServicesSectionProps) {
  const prefersReduced = useReducedMotion();
  const runwayRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [isDesktop, setIsDesktop] = useState(false);
  const [maxScrollX, setMaxScrollX] = useState(0);
  const [runwayHeight, setRunwayHeight] = useState<number | undefined>(undefined);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const updateMeasurements = () => {
      const desktop = window.innerWidth >= 768;
      setIsDesktop(desktop);

      if (!desktop || prefersReduced) {
        setMaxScrollX(0);
        setRunwayHeight(undefined);
        return;
      }

      const track = trackRef.current;
      const viewport = viewportRef.current;
      if (!track || !viewport) return;

      const overflow = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setMaxScrollX(overflow);
      // Pin runway height = 100vh for sticky frame + compact horizontal scroll travel distance
      setRunwayHeight(overflow > 0 ? window.innerHeight + overflow * 0.65 : undefined);
    };

    updateMeasurements();
    const ro = new ResizeObserver(updateMeasurements);
    if (trackRef.current) ro.observe(trackRef.current);
    if (viewportRef.current) ro.observe(viewportRef.current);
    window.addEventListener('resize', updateMeasurements);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateMeasurements);
    };
  }, [prefersReduced]);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 460,
    damping: 42,
    restDelta: 0.001,
  });

  const x = useTransform(smoothProgress, [0, 1], [0, -maxScrollX]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(
      PRACTICE_AREAS.length - 1,
      Math.max(0, Math.floor(latest * PRACTICE_AREAS.length))
    );
    setActiveIndex(idx);
  });

  const jumpToCard = (idx: number) => {
    if (!runwayRef.current || !isDesktop || !runwayHeight) return;
    const rect = runwayRef.current.getBoundingClientRect();
    const runwayTop = window.scrollY + rect.top;
    const scrollable = runwayHeight - window.innerHeight;
    const targetProgress = idx / (PRACTICE_AREAS.length - 1);
    window.scrollTo({
      top: runwayTop + scrollable * targetProgress,
      behavior: 'smooth',
    });
  };

  return (
    <section id="services" className="pt-20 sm:pt-28 pb-20 sm:pb-28 bg-white text-black border-t border-black/10">
      {/* Top Services Header */}
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-14 border-b border-black/10 text-left">
            <div className="lg:col-span-7">
              <p className="eyebrow text-black">Enterprise AI Consulting Services</p>
              <AnimatedText
                as="h2"
                lines={[
                  { text: 'Architecture and delivery' },
                  { text: 'for production AI.', className: 'text-black' },
                ]}
                className="display mt-3 text-3xl sm:text-4xl lg:text-[2.95rem] font-semibold leading-[1.06] text-black [text-wrap:balance]"
              />
            </div>

            <div className="lg:col-span-5 flex flex-col items-start gap-6">
              <p className="text-lg sm:text-[1.2rem] leading-relaxed text-zinc-700">
                Clarity2Cloud Technology Pvt Ltd helps enterprises plan, secure, and operationalize
                artificial intelligence. We bridge the gap between isolated AI experiments and
                resilient, cost-efficient production systems.
              </p>
              <RollingButton
                variant="primary"
                onClick={() => onNavigate('brief')}
                icon={<ArrowRight className="w-4 h-4" />}
              >
                Book a Consultation
              </RollingButton>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Our Four Practice Areas: Pinned Horizontal Scroll Runway */}
      <div
        ref={runwayRef}
        style={isDesktop && !prefersReduced && runwayHeight ? { height: `${runwayHeight}px` } : undefined}
        className="relative mt-6 md:mt-0"
      >
        <div
          className={
            isDesktop && !prefersReduced
              ? 'sticky top-0 min-h-screen flex flex-col justify-center pt-[76px] pb-6 overflow-x-clip'
              : 'py-10'
          }
        >
          {/* Pinned Section Header + Progress Bar */}
          <div className="mx-auto max-w-[1200px] w-full px-5 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-4 md:mb-5 pb-3.5 border-b border-black/10 text-left">
              <div>
                <p className="eyebrow text-black">Our Four Practice Areas</p>
                <AnimatedText
                  as="h3"
                  lines={[{ text: 'Engineered expertise for mission-critical AI workloads.' }]}
                  className="display mt-1 text-xl sm:text-2xl lg:text-[1.75rem] font-semibold text-black leading-tight"
                />
              </div>

              {/* Interactive Card Dot Indicators + Progress Track on Desktop */}
              <div className="flex flex-col items-start md:items-end gap-2.5 shrink-0">
                <div className="hidden md:flex items-center gap-1.5">
                  {PRACTICE_AREAS.map((p, idx) => {
                    const isCurrent = activeIndex === idx;
                    return (
                      <motion.button
                        key={p.id}
                        type="button"
                        aria-label={`Jump to ${p.title}`}
                        whileTap={prefersReduced ? undefined : { scale: 0.94 }}
                        onClick={() => jumpToCard(idx)}
                        className={`relative px-3 py-1 rounded-full font-mono text-xs transition-colors cursor-pointer ${
                          isCurrent
                            ? 'text-white font-semibold'
                            : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 hover:text-black'
                        }`}
                      >
                        {isCurrent && (
                          <motion.span
                            layoutId="services-index-pill-count"
                            transition={VERITY_SPRING}
                            className="absolute inset-0 rounded-full bg-black"
                          />
                        )}
                        <span className="relative z-10 tnum">
                          <AnimatedCounter value={Number(p.num)} decimals={0} suffix="" durationMs={700} />
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
                {isDesktop && !prefersReduced && (
                  <div className="hidden md:block w-44 h-[3px] rounded-full bg-black/10 overflow-hidden">
                    <motion.div
                      style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
                      className="h-full w-full bg-black rounded-full"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Horizontal Scroll Viewport & Track */}
          <div
            ref={viewportRef}
            className={`w-full py-2 ${
              isDesktop && !prefersReduced
                ? 'overflow-x-clip'
                : 'overflow-x-auto snap-x snap-mandatory pb-4'
            }`}
          >
            <motion.div
              ref={trackRef}
              style={isDesktop && !prefersReduced ? { x } : undefined}
              className="flex w-max gap-4 sm:gap-5 px-5 sm:px-6 lg:px-[max(2rem,calc((100vw-1200px)/2+2rem))]"
            >
              {PRACTICE_AREAS.map((practice, idx) => (
                <motion.div
                  key={practice.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 24, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.52, delay: Math.min(idx * 0.07, 0.21), ease: VERITY_EASE }}
                  className="w-[82vw] sm:w-[375px] md:w-[400px] lg:w-[430px] shrink-0 snap-center flex"
                >
                  <InteractiveCard className="relative overflow-hidden flex flex-col justify-between w-full min-h-[330px] rounded-3xl border border-black/12 bg-zinc-50/75 p-7 sm:p-8 hover:bg-white hover:border-black/40 hover:shadow-[0_24px_52px_-24px_rgba(0,0,0,0.18)] transition-colors text-left">
                    <div>
                      <div className="flex items-center gap-3.5">
                        <motion.div
                          whileHover={prefersReduced ? undefined : { scale: 1.1, rotate: -6 }}
                          whileTap={prefersReduced ? undefined : { scale: 0.94 }}
                          transition={VERITY_SPRING}
                          className="flex shrink-0 items-center justify-center text-black"
                        >
                          {practice.icon}
                        </motion.div>
                        <h4 className="display text-2xl sm:text-[1.6rem] font-semibold text-black leading-snug tracking-tight">
                          {practice.title}
                        </h4>
                      </div>
                      <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-zinc-700">
                        {practice.description}
                      </p>
                    </div>

                    <div className="mt-8 pt-6 border-t border-black/10">
                      <RollingButton
                        variant="primary"
                        onClick={() => onNavigate(practice.targetPage)}
                        icon={<ArrowRight className="w-4 h-4" />}
                        className="w-full justify-between !px-5"
                      >
                        {practice.ctaText}
                      </RollingButton>
                    </div>
                  </InteractiveCard>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* How We Engage: Scroll-Driven Glowing Connector Line & Sequential Card Illumination */}
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="mt-20 pt-20 border-t border-black/10">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14 pb-4 border-b border-black/10 text-left">
              <div>
                <p className="eyebrow text-black">How We Engage</p>
                <AnimatedText
                  as="h3"
                  lines={[{ text: 'A disciplined engagement model from audit to production.' }]}
                  className="display mt-2 text-2xl sm:text-3xl font-semibold text-black"
                />
              </div>
              <p className="text-base text-zinc-600 max-w-sm text-left md:text-right leading-relaxed">
                Scroll to animate the architecture milestones and sequence delivery phases.
              </p>
            </div>
          </Reveal>

          {/* Scroll Track for Engagement Staircase Ladder Timeline */}
          <EngagementStaircase isDesktop={isDesktop} prefersReduced={!!prefersReduced} />
        </div>

        {/* Ready to move AI into production? — Redesigned Banner with Scroll Zoom-In Reveal */}
        <ProductionCtaBanner onNavigate={onNavigate} prefersReduced={!!prefersReduced} />
      </div>
    </section>
  );
}

function ProductionCtaBanner({
  onNavigate,
  prefersReduced,
}: {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  prefersReduced: boolean;
}) {
  const bannerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ['start 94%', 'center 62%'],
  });

  const smoothZoom = useSpring(scrollYProgress, {
    stiffness: 380,
    damping: 38,
    restDelta: 0.001,
  });

  const scale = useTransform(smoothZoom, [0, 1], [0.88, 1]);
  const opacity = useTransform(smoothZoom, [0, 0.35, 1], [0.25, 0.78, 1]);
  const bgScale = useTransform(smoothZoom, [0, 1], [1.18, 1.02]);
  const innerY = useTransform(smoothZoom, [0, 1], [24, 0]);

  return (
    <div ref={bannerRef} className="mt-24">
      <motion.div
        style={
          prefersReduced
            ? undefined
            : {
                scale,
                opacity,
                transformOrigin: '50% 50%',
                willChange: 'transform, opacity',
              }
        }
        className="relative overflow-hidden rounded-[28px] border border-white/15 bg-black text-white shadow-[0_32px_80px_-28px_rgba(0,0,0,0.45)]"
      >
        {/* Atmospheric Backdrop with Counter-Scale Zoom Depth */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.img
            src="/src/assets/images/planning_cta_bg_1797490948888.jpg"
            alt=""
            referrerPolicy="no-referrer"
            style={prefersReduced ? undefined : { scale: bgScale, willChange: 'transform' }}
            className="h-full w-full object-cover object-center opacity-55 select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-black/60 to-black/90" />
          <div
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
              backgroundSize: '64px 64px',
            }}
          />
        </div>

        <motion.div
          style={prefersReduced ? undefined : { y: innerY }}
          className="relative z-10 p-8 sm:p-12 lg:p-14"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end text-left">
            {/* Left Editorial Statement */}
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">
                Production Readiness
              </p>
              <AnimatedText
                as="h3"
                lines={[
                  { text: 'Ready to move AI' },
                  { text: 'into production?' },
                ]}
                className="display mt-3 text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold leading-[1.06] text-white [text-wrap:balance]"
              />
              <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-zinc-300">
                Speak with our consulting team to scope your architecture, security, or
                infrastructure roadmap — built for real enterprise workloads from day one.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <RollingButton
                  variant="inverse"
                  onClick={() => onNavigate('brief')}
                  icon={<ArrowRight className="w-4 h-4" />}
                >
                  Book a Consultation
                </RollingButton>
              </div>
            </div>

            {/* Right Architectural Scope Breakdown */}
            <div className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-10">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-zinc-400 pb-3 border-b border-white/15">
                Consultation Scope
              </p>
              <ul className="divide-y divide-white/10">
                {[
                  { num: '01', label: 'Architecture & FinOps Review' },
                  { num: '02', label: 'Security & Sovereignty Audit' },
                  { num: '03', label: 'Production Pilot Roadmap' },
                ].map((item) => (
                  <li
                    key={item.num}
                    className="flex items-center justify-between gap-4 py-3.5 text-sm sm:text-[15px] text-zinc-200"
                  >
                    <span className="font-medium text-white">{item.label}</span>
                    <span className="font-mono text-xs text-zinc-400 tnum">{item.num}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

interface LPathSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  dx: number;
  dy: number;
  len: number;
  d: string;
}

interface StaircaseGeometry {
  l1: LPathSegment;
  l2: LPathSegment;
}

function buildLSegment(
  from: HTMLElement,
  to: HTMLElement
): LPathSegment {
  const x1 = from.offsetLeft + from.offsetWidth;
  const y1 = from.offsetTop + from.offsetHeight * 0.5;
  const x2 = to.offsetLeft + to.offsetWidth * 0.5;
  const y2 = to.offsetTop;
  const dx = Math.max(0, x2 - x1);
  const dy = Math.max(0, y2 - y1);
  return {
    x1,
    y1,
    x2,
    y2,
    dx,
    dy,
    len: dx + dy,
    d: `M ${x1} ${y1} L ${x2} ${y1} L ${x2} ${y2}`,
  };
}

function EngagementStaircase({
  isDesktop,
  prefersReduced,
}: {
  isDesktop: boolean;
  prefersReduced: boolean;
}) {
  const runwayRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [geo, setGeo] = useState<StaircaseGeometry | null>(null);
  const [litCount, setLitCount] = useState(1);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start 96px', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 480,
    damping: 42,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    const next = latest >= 0.95 ? 3 : latest >= 0.47 ? 2 : 1;
    setLitCount((prev) => (prev === next ? prev : next));
  });

  useEffect(() => {
    if (!isDesktop || prefersReduced) {
      setGeo(null);
      return;
    }

    const measure = () => {
      const s0 = slotRefs.current[0];
      const s1 = slotRefs.current[1];
      const s2 = slotRefs.current[2];
      if (!s0 || !s1 || !s2) return;
      setGeo({
        l1: buildLSegment(s0, s1),
        l2: buildLSegment(s1, s2),
      });
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (containerRef.current) ro.observe(containerRef.current);
    slotRefs.current.forEach((el) => {
      if (el) ro.observe(el);
    });
    window.addEventListener('resize', measure);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [isDesktop, prefersReduced]);

  const dashOffset1 = useTransform(smoothProgress, (v) => {
    if (!geo) return 0;
    const p = Math.min(1, Math.max(0, v / 0.48));
    return geo.l1.len * (1 - p);
  });

  const dashOffset2 = useTransform(smoothProgress, (v) => {
    if (!geo) return 0;
    const p = Math.min(1, Math.max(0, (v - 0.48) / 0.48));
    return geo.l2.len * (1 - p);
  });

  const dotX = useTransform(smoothProgress, (v) => {
    if (!geo) return 0;
    if (v < 0.48) {
      const d = (Math.max(0, v) / 0.48) * geo.l1.len;
      return d <= geo.l1.dx ? geo.l1.x1 + d : geo.l1.x2;
    }
    const d = Math.min(1, (v - 0.48) / 0.48) * geo.l2.len;
    return d <= geo.l2.dx ? geo.l2.x1 + d : geo.l2.x2;
  });

  const dotY = useTransform(smoothProgress, (v) => {
    if (!geo) return 0;
    if (v < 0.48) {
      const d = (Math.max(0, v) / 0.48) * geo.l1.len;
      return d <= geo.l1.dx ? geo.l1.y1 : geo.l1.y1 + (d - geo.l1.dx);
    }
    const d = Math.min(1, (v - 0.48) / 0.48) * geo.l2.len;
    return d <= geo.l2.dx ? geo.l2.y1 : geo.l2.y1 + (d - geo.l2.dx);
  });

  const useScrollStaircase = isDesktop && !prefersReduced;

  return (
    <div
      ref={runwayRef}
      style={{ height: useScrollStaircase ? '155vh' : 'auto' }}
      className="relative"
    >
      <div
        className={
          useScrollStaircase
            ? 'sticky top-24 min-h-[calc(100vh-7rem)] flex flex-col justify-center py-4'
            : 'py-4'
        }
      >
        <div
          ref={containerRef}
          className="relative w-full max-w-[1200px] mx-auto flex flex-col gap-6 md:gap-8"
        >
          {/* SVG L-shaped stepped connectors + scroll-scrubbed glowing beam & leading dot */}
          {useScrollStaircase && geo && (
            <svg
              aria-hidden="true"
              className="hidden md:block absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible"
            >
              {/* Subtle dotted L-shaped base tracks */}
              <path
                d={geo.l1.d}
                fill="none"
                stroke="rgba(0,0,0,0.18)"
                strokeWidth="1.75"
                strokeDasharray="4 5"
                strokeLinecap="round"
              />
              <path
                d={geo.l2.d}
                fill="none"
                stroke="rgba(0,0,0,0.18)"
                strokeWidth="1.75"
                strokeDasharray="4 5"
                strokeLinecap="round"
              />

              {/* Subtle edge port anchors */}
              <circle cx={geo.l1.x1} cy={geo.l1.y1} r="3" fill="#ffffff" stroke="rgba(0,0,0,0.28)" strokeWidth="1.5" />
              <circle cx={geo.l1.x2} cy={geo.l1.y2} r="3" fill="#ffffff" stroke="rgba(0,0,0,0.28)" strokeWidth="1.5" />
              <circle cx={geo.l2.x1} cy={geo.l2.y1} r="3" fill="#ffffff" stroke="rgba(0,0,0,0.28)" strokeWidth="1.5" />
              <circle cx={geo.l2.x2} cy={geo.l2.y2} r="3" fill="#ffffff" stroke="rgba(0,0,0,0.28)" strokeWidth="1.5" />

              {/* Soft glow halo along scrubbed L-shaped beam */}
              <motion.path
                d={geo.l1.d}
                fill="none"
                stroke="rgba(0,0,0,0.12)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={geo.l1.len}
                style={{ strokeDashoffset: dashOffset1 }}
              />
              <motion.path
                d={geo.l2.d}
                fill="none"
                stroke="rgba(0,0,0,0.12)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={geo.l2.len}
                style={{ strokeDashoffset: dashOffset2 }}
              />

              {/* Crisp primary accent beam */}
              <motion.path
                d={geo.l1.d}
                fill="none"
                stroke="#000000"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={geo.l1.len}
                style={{ strokeDashoffset: dashOffset1 }}
              />
              <motion.path
                d={geo.l2.d}
                fill="none"
                stroke="#000000"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={geo.l2.len}
                style={{ strokeDashoffset: dashOffset2 }}
              />

              {/* Leading glowing dot */}
              <motion.circle
                cx={dotX}
                cy={dotY}
                r="10"
                fill="rgba(0,0,0,0.14)"
              />
              <motion.circle
                cx={dotX}
                cy={dotY}
                r="4.5"
                fill="#000000"
                stroke="#ffffff"
                strokeWidth="1.5"
              />
            </svg>
          )}

          {ENGAGEMENT_STEPS.map((item, idx) => {
            const isLit = useScrollStaircase ? idx < litCount : true;

            const stairAlignment =
              idx === 0
                ? 'w-full md:w-[40%] lg:w-[38%] md:ml-0'
                : idx === 1
                  ? 'w-full md:w-[40%] lg:w-[38%] md:ml-[30%] lg:ml-[31%]'
                  : 'w-full md:w-[40%] lg:w-[38%] md:ml-[60%] lg:ml-[62%]';

            return (
              <div
                key={item.step}
                ref={(el) => {
                  slotRefs.current[idx] = el;
                }}
                className={`relative z-10 ${stairAlignment}`}
              >
                <div
                  className={`transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isLit
                      ? 'opacity-100 translate-y-0 scale-100'
                      : 'opacity-60 translate-y-1.5 scale-[0.985]'
                  }`}
                >
                  <InteractiveCard
                    className={`w-full rounded-3xl border p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ${
                      isLit
                        ? 'bg-white border-black/35 shadow-[0_20px_48px_-20px_rgba(0,0,0,0.16)] ring-1 ring-black/10'
                        : 'bg-zinc-50/80 border-black/12 shadow-none'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`font-mono text-xs font-semibold px-3 py-1 rounded-full border transition-colors ${
                            isLit
                              ? 'bg-black text-white border-black'
                              : 'bg-white text-zinc-600 border-black/15'
                          }`}
                        >
                          Phase {item.step}
                        </span>
                        {isLit && (
                          <span className="font-mono text-[11px] text-zinc-500 uppercase tracking-wider">
                            Active Milestone
                          </span>
                        )}
                      </div>
                      <h4 className="display mt-4 text-lg sm:text-[1.28rem] font-semibold text-black leading-snug">
                        {item.title}
                      </h4>
                      <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-zinc-700">
                        {item.description}
                      </p>
                    </div>
                  </InteractiveCard>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}


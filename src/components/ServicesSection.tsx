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
    targetPage: 'ritvam' as PageRoute,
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
    targetPage: 'ritvam' as PageRoute,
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
      // Pin runway height = 100vh for sticky frame + horizontal scroll travel distance
      setRunwayHeight(overflow > 0 ? window.innerHeight + overflow * 1.15 : undefined);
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
    stiffness: 180,
    damping: 30,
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
          {(() => {
            const engageRunwayRef = useRef<HTMLDivElement>(null);
            const [engageProgress, setEngageProgress] = useState(0);

            useEffect(() => {
              const handleScroll = () => {
                const el = engageRunwayRef.current;
                if (!el) return;
                const rect = el.getBoundingClientRect();
                const windowH = window.innerHeight;
                const totalH = rect.height - windowH;
                if (totalH <= 0) return;
                const scrolled = windowH - rect.top;
                const prog = Math.min(1, Math.max(0, scrolled / totalH));
                setEngageProgress(prog);
              };

              window.addEventListener('scroll', handleScroll, { passive: true });
              handleScroll();
              return () => window.removeEventListener('scroll', handleScroll);
            }, []);

            return (
              <div
                ref={engageRunwayRef}
                style={{ height: isDesktop && !prefersReduced ? '240vh' : 'auto' }}
                className="relative"
              >
                <div
                  className={
                    isDesktop && !prefersReduced
                      ? 'sticky top-24 min-h-[80vh] flex flex-col justify-center'
                      : 'py-6'
                  }
                >
                  <div className="relative max-w-[1050px] mx-auto flex flex-col gap-12 lg:gap-16">
                    {/* SVG L-shaped connecting paths between Card 01 -> 02 -> 03 on desktop */}
                    {isDesktop && !prefersReduced && (
                      <svg
                        aria-hidden="true"
                        className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible"
                      >
                        {/* Dotted background path connecting Card 01 bottom-right to Card 02 top-left, and Card 02 to 03 */}
                        <path
                          d="M 320 180 L 460 180 L 460 260 L 600 260"
                          fill="none"
                          stroke="rgba(0,0,0,0.18)"
                          strokeWidth="2"
                          strokeDasharray="4 4"
                        />
                        <path
                          d="M 640 440 L 780 440 L 780 520 L 920 520"
                          fill="none"
                          stroke="rgba(0,0,0,0.18)"
                          strokeWidth="2"
                          strokeDasharray="4 4"
                        />

                        {/* Animated Glowing Beam & Leading Dot */}
                        {/* We map engageProgress (0 to 1) along the total L-shape sequence */}
                        {(() => {
                          const totalLen = 600;
                          const currentLen = engageProgress * totalLen;
                          return (
                            <>
                              <path
                                d="M 320 180 L 460 180 L 460 260 L 600 260 L 640 440 L 780 440 L 780 520 L 920 520"
                                fill="none"
                                stroke="#000000"
                                strokeWidth="3"
                                strokeDasharray={totalLen}
                                strokeDashoffset={totalLen - currentLen}
                                className="transition-all duration-75"
                              />
                            </>
                          );
                        })()}
                      </svg>
                    )}

                    {ENGAGEMENT_STEPS.map((item, idx) => {
                      const threshold = idx / ENGAGEMENT_STEPS.length;
                      const isLit = isDesktop && !prefersReduced ? engageProgress >= threshold - 0.08 : true;

                      // Staircase ladder alignment classes:
                      // Phase 01: left-aligned
                      // Phase 02: center/right-indented
                      // Phase 03: right-indented
                      const stairAlignment =
                        idx === 0
                          ? 'mr-auto max-w-[440px]'
                          : idx === 1
                            ? 'mx-auto max-w-[440px] translate-x-0 lg:translate-x-12'
                            : 'ml-auto max-w-[440px] translate-x-0 lg:translate-x-24';

                      return (
                        <div
                          key={item.step}
                          style={{
                            opacity: isLit ? 1 : 0.6,
                            transform: isLit ? 'translateY(0) scale(1)' : 'translateY(6px) scale(0.98)',
                            transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
                          }}
                          className={`relative z-10 w-full ${stairAlignment}`}
                        >
                          <InteractiveCard
                            className={`w-full rounded-3xl border p-7 sm:p-9 flex flex-col justify-between transition-all duration-300 ${
                              isLit
                                ? 'bg-white border-black/35 shadow-[0_20px_48px_-20px_rgba(0,0,0,0.15)] ring-1 ring-black/10'
                                : 'bg-zinc-50/80 border-black/12 shadow-xs'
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
                              <h4 className="display mt-5 text-xl sm:text-[1.4rem] font-semibold text-black leading-snug">
                                {item.title}
                              </h4>
                              <p className="mt-3.5 text-base sm:text-[17px] leading-relaxed text-zinc-700">
                                {item.description}
                              </p>
                            </div>
                          </InteractiveCard>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })()}
        </div>

        {/* Ready to move AI into production? (Card matching Insights CTA card) */}
        <div className="mt-24 rounded-3xl border border-white/20 bg-black text-white p-8 sm:p-12 text-center relative overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              src="/assets/aistudio/bg2_21812119.jpg"
              alt=""
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center opacity-45 animate-hero-wave select-none"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-black/90" />
          </div>
          <div className="relative z-10">
            <Reveal>
              <AnimatedText
                as="h3"
                lines={[{ text: 'Ready to move AI into production?' }]}
                className="display text-3xl sm:text-4xl font-semibold text-white"
              />
              <p className="mx-auto mt-4 max-w-2xl text-lg sm:text-[1.2rem] text-white leading-relaxed">
                Speak with our consulting team to scope your architecture, security, or infrastructure
                roadmap.
              </p>
              <div className="mt-8 flex justify-center">
                <RollingButton
                  variant="inverse"
                  onClick={() => onNavigate('brief')}
                  icon={<ArrowRight className="w-4 h-4" />}
                >
                  Book a Consultation
                </RollingButton>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

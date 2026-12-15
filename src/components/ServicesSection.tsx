import React from 'react';
import { ArrowRight, Check, Cpu, GitBranch, Lock, ShieldCheck } from 'lucide-react';
import { PageRoute } from '../data/verityData';
import {
  AnimatedIconBadge,
  AnimatedText,
  InteractiveCard,
  Reveal,
  RollingButton,
} from './MotionPrimitives';

interface ServicesSectionProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const PRACTICE_AREAS = [
  {
    id: 'sovereign-intelligence',
    num: '01',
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
  return (
    <>
      {/* Services Header & Practice Areas Section (White) */}
      <section id="services" className="py-20 sm:py-28 bg-white text-black border-t border-black/10">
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
                <p className="text-base sm:text-lg leading-relaxed text-zinc-700">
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

          {/* Our Four Practice Areas */}
          <div className="mt-16">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-4 border-b border-black/10 text-left">
                <div>
                  <p className="eyebrow text-black">Our Four Practice Areas</p>
                  <h3 className="display mt-2 text-2xl sm:text-3xl font-semibold text-black">
                    Engineered expertise for mission-critical AI workloads.
                  </h3>
                </div>
                <p className="text-sm text-zinc-600 max-w-sm text-left md:text-right">
                  Four specialized consulting disciplines covering data sovereignty, compute
                  economics, security, and continuous delivery.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PRACTICE_AREAS.map((practice, idx) => (
                <Reveal key={practice.id} delay={idx * 0.06} className="flex">
                  <InteractiveCard className="relative overflow-hidden flex flex-col justify-between w-full rounded-3xl border border-black/15 bg-white p-7 sm:p-9 hover:border-black/40 hover:shadow-[0_20px_48px_-28px_rgba(0,0,0,0.14)] transition-colors">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <AnimatedIconBadge className="flex h-11 w-11 items-center justify-center rounded-xl border border-black/15 bg-zinc-50">
                          {practice.icon}
                        </AnimatedIconBadge>
                        <span className="font-mono text-xs text-black tnum">{practice.num}</span>
                      </div>

                      <h4 className="display mt-6 text-xl sm:text-2xl font-semibold text-black">
                        {practice.title}
                      </h4>
                      <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-black">
                        {practice.description}
                      </p>

                      <div className="mt-6 pt-5 border-t border-black/10">
                        <p className="font-mono text-xs uppercase tracking-wider text-black font-semibold mb-3">
                          Focus areas:
                        </p>
                        <ul className="space-y-2">
                          {practice.focusAreas.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-black">
                              <Check className="w-4 h-4 text-black shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-8 pt-5 border-t border-black/10">
                      <button
                        type="button"
                        onClick={() => onNavigate(practice.targetPage)}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-black hover:underline cursor-pointer group/link"
                      >
                        <span>{practice.ctaText}</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-1" />
                      </button>
                    </div>
                  </InteractiveCard>
                </Reveal>
              ))}
            </div>
          </div>

          {/* How We Engage */}
          <div className="mt-24 pt-16 border-t border-black/10">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-4 border-b border-black/10 text-left">
                <div>
                  <p className="eyebrow text-black">How We Engage</p>
                  <h3 className="display mt-2 text-2xl sm:text-3xl font-semibold text-black">
                    A disciplined engagement model from audit to production.
                  </h3>
                </div>
                <p className="text-sm text-zinc-600 max-w-sm text-left md:text-right">
                  Structured milestones with clear architectural deliverables and internal team
                  handover.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ENGAGEMENT_STEPS.map((item, idx) => (
                <Reveal key={item.step} delay={idx * 0.06} className="flex">
                  <InteractiveCard className="w-full rounded-3xl border border-black/15 bg-white p-7 sm:p-8 hover:border-black/40 transition-colors flex flex-col justify-between">
                    <div>
                      <span className="font-mono text-xs text-black tnum font-semibold">
                        Phase {item.step}
                      </span>
                      <h4 className="display mt-4 text-lg sm:text-xl font-semibold text-black">
                        {item.title}
                      </h4>
                      <p className="mt-3 text-sm leading-relaxed text-black">{item.description}</p>
                    </div>
                  </InteractiveCard>
                </Reveal>
              ))}
            </div>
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
                <h3 className="display text-3xl sm:text-4xl font-semibold text-white">
                  Ready to move AI into production?
                </h3>
                <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-white leading-relaxed">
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
    </>
  );
}

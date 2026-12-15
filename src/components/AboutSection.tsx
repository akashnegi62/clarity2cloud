import React from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  ExternalLink,
  Server,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { PageRoute } from '../data/verityData';
import {
  AnimatedIconBadge,
  BlackWaveBackdrop,
  InteractiveCard,
  Reveal,
} from './MotionPrimitives';

interface AboutSectionProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const EXECUTION_GAPS = [
  {
    num: '01',
    realityTitle: 'Disconnected stacks',
    realityDesc:
      'Cloud, data, and AI initiatives live in silos — slowing decisions and compounding cost.',
    approachTitle: 'Strategic clarity',
    approachDesc:
      'A pragmatic AI roadmap aligned to ROI, infrastructure reality, and enterprise risk tolerance.',
  },
  {
    num: '02',
    realityTitle: 'Unproven AI investment',
    realityDesc:
      'Pilots multiply, ROI does not. Enterprises lack a scalable path from experiment to production.',
    approachTitle: 'Production architecture',
    approachDesc:
      'Resilient cloud, data, and DevOps foundations engineered for real workloads, not pilot demonstrations.',
  },
  {
    num: '03',
    realityTitle: 'Operational drag',
    realityDesc:
      'Manual workflows and brittle integrations cap the velocity of every transformation program.',
    approachTitle: 'Continuous compounding',
    approachDesc:
      'Iterative delivery practices that embed AI governance, security, and cost efficiency into daily operations.',
  },
];

export function AboutSection({ onNavigate }: AboutSectionProps) {
  const handleSisterBrandClick = (brand: 'ritvam' | 'gpumonk', url: string) => {
    if (brand === 'ritvam') {
      onNavigate('ritvam');
    } else {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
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
              <h2 className="display mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.1] text-black">
                Enterprise AI consulting built for production.
              </h2>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-black/85">
                Clarity2Cloud Technology Pvt Ltd is an AI consulting firm headquartered in India. We help
                organizations plan, architect, and operationalize artificial intelligence across cloud,
                data, and security environments — engineered to make AI practical, measurable, and
                scalable.
              </p>
            </Reveal>

            {/* Right Column: Mission Definition Card */}
            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="rounded-3xl border border-black/15 bg-zinc-50 p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-black" />
                    <span className="font-mono text-xs uppercase tracking-wider text-black font-semibold">
                      Enterprise Practice
                    </span>
                  </div>
                  <h3 className="display mt-3 text-xl sm:text-2xl font-semibold text-black leading-snug">
                    What is Clarity2Cloud?
                  </h3>
                  <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-zinc-700">
                    Clarity2Cloud Technology Pvt Ltd is an enterprise AI consulting practice that helps
                    organizations move from isolated experiments to production AI systems. Our teams
                    advise on and deliver Sovereign Intelligence, Elastic Infrastructure, Defensive AI,
                    and AI First DevOps.
                  </p>
                </div>

                {/* Core Practice Pillars Badges */}
                <div className="mt-8 pt-6 border-t border-black/10">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-black/60 font-semibold mb-3">
                    Practice Capabilities:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Sovereign Intelligence',
                      'Elastic Infrastructure',
                      'Defensive AI',
                      'AI First DevOps',
                    ].map((pillar) => (
                      <span
                        key={pillar}
                        className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-3.5 py-1.5 text-xs font-medium text-black shadow-xs"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-black" />
                        {pillar}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* The Reality & Our Approach: Execution Gap Resolution Framework */}
          <div className="mt-20">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-4 border-b border-black/10">
                <div className="text-left">
                  <p className="eyebrow text-black">The AI Execution Gap</p>
                  <h3 className="display mt-2 text-2xl sm:text-3xl font-semibold text-black">
                    The gap between AI ambition and execution.
                  </h3>
                </div>
                <p className="text-sm text-zinc-600 max-w-md text-left md:text-right">
                  How our consulting methodology systematically closes the gap between isolated pilots and
                  production scale.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {EXECUTION_GAPS.map((gap, idx) => (
                <Reveal key={gap.num} delay={idx * 0.08} className="flex">
                  <InteractiveCard className="w-full rounded-3xl border border-black/15 bg-white p-7 sm:p-8 hover:border-black/40 hover:shadow-[0_20px_48px_-28px_rgba(0,0,0,0.12)] transition-colors flex flex-col justify-between text-left">
                    <div>
                      <div className="flex items-center justify-between gap-2 pb-4 border-b border-black/10">
                        <span className="font-mono text-xs font-semibold text-black">
                          Execution Vector {gap.num}
                        </span>
                        <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-black/5 text-black font-medium">
                          Friction → Solution
                        </span>
                      </div>

                      {/* The Reality */}
                      <div className="mt-5">
                        <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-zinc-500 font-medium">
                          <AlertCircle className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                          <span>The Reality</span>
                        </div>
                        <h4 className="display mt-2 text-lg font-semibold text-black">
                          {gap.realityTitle}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                          {gap.realityDesc}
                        </p>
                      </div>

                      {/* Engineered Transition Divider */}
                      <div className="my-5 flex items-center gap-3">
                        <div className="h-px flex-1 bg-black/10" />
                        <span className="font-mono text-[10px] uppercase tracking-wider text-black font-semibold bg-zinc-100 px-2 py-0.5 rounded">
                          How We Close It
                        </span>
                        <div className="h-px flex-1 bg-black/10" />
                      </div>

                      {/* Our Approach */}
                      <div>
                        <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-black font-semibold">
                          <Check className="w-3.5 h-3.5 text-black shrink-0" />
                          <span>Our Approach</span>
                        </div>
                        <h4 className="display mt-2 text-lg font-semibold text-black">
                          {gap.approachTitle}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-black">
                          {gap.approachDesc}
                        </p>
                      </div>
                    </div>
                  </InteractiveCard>
                </Reveal>
              ))}
            </div>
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
                <h3 className="display mt-2 text-2xl sm:text-3xl lg:text-4xl font-semibold text-white">
                  Specialised software &amp; infrastructure for enterprise AI.
                </h3>
                <p className="mt-3 text-base text-zinc-300 leading-relaxed">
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
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3">
                    <AnimatedIconBadge className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-black">
                      <ShieldCheck className="w-5 h-5 text-white" />
                    </AnimatedIconBadge>
                    <span className="font-mono text-xs text-white flex items-center gap-1 group-hover:underline">
                      ritvam.ai <ExternalLink className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <h3 className="display mt-6 text-2xl font-semibold text-white">Ritvam</h3>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-zinc-300">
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
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-zinc-300">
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

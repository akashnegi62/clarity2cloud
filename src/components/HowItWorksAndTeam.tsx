import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check, Cpu, Server, Shield, Users } from 'lucide-react';
import { OPEN_SOURCE_AGENTS, PageRoute } from '../data/verityData';
import {
  AnimatedIconBadge,
  AnimatedText,
  BlackWaveBackdrop,
  InteractiveCard,
  Reveal,
  RollingButton,
  VERITY_EASE,
  VERITY_SPRING,
} from './MotionPrimitives';

interface HowItWorksAndTeamProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function HowItWorksAndTeam({ onNavigate }: HowItWorksAndTeamProps) {
  const prefersReduced = useReducedMotion();
  const [selectedAgentId, setSelectedAgentId] = useState(OPEN_SOURCE_AGENTS[0].id);
  const activeAgent =
    OPEN_SOURCE_AGENTS.find((a) => a.id === selectedAgentId) ?? OPEN_SOURCE_AGENTS[0];

  return (
    <>
      {/* Section 5: Runs on the platform (White) */}
      <section id="agents" className="py-20 sm:py-28 bg-white text-black border-t border-black/10">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="eyebrow text-zinc-500">Runs on the platform</p>
              <AnimatedText
                as="h2"
                className="display mt-3 text-3xl sm:text-4xl lg:text-[2.9rem] font-semibold leading-[1.08] text-black [text-wrap:balance]"
                lines={[{ text: 'What runs on top.' }]}
              />
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-600">
                The workforce and the agents aren’t the product. They’re what governed execution
                looks like when it’s real.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: AI Workforce */}
            <Reveal delay={0.05} className="lg:col-span-5 flex">
              <InteractiveCard className="flex flex-col justify-between w-full rounded-3xl border border-black/10 bg-zinc-50 p-6 sm:p-8 hover:border-black/25 transition-colors">
                <div>
                  <AnimatedIconBadge className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 bg-white">
                    <Users className="w-5 h-5 text-black" />
                  </AnimatedIconBadge>
                  <h3 className="display mt-6 text-2xl font-semibold text-black">
                    AI Workforce
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-600">
                    Role-based AI workers running under central governance — available as part of
                    an enterprise deployment.
                  </p>

                  <ul className="mt-6 pt-6 border-t border-black/10 space-y-3">
                    {[
                      'Scoped identity and least-privilege tool access',
                      'Policy enforcement bound to Ritvam chokepoints',
                      'Full compliance auditability per role and action',
                    ].map((line) => (
                      <li key={line} className="flex items-start gap-2.5 text-sm text-zinc-700">
                        <Check className="w-4 h-4 text-black shrink-0 mt-0.5" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-5 border-t border-black/10">
                  <RollingButton
                    variant="primary"
                    onClick={() => onNavigate('brief')}
                    icon={<ArrowRight className="w-4 h-4" />}
                  >
                    Explore Workforce
                  </RollingButton>
                </div>
              </InteractiveCard>
            </Reveal>

            {/* Right: Open-Source Agents */}
            <Reveal delay={0.1} className="lg:col-span-7 flex">
              <InteractiveCard className="flex flex-col justify-between w-full rounded-3xl border border-black/10 bg-zinc-50 p-6 sm:p-8 hover:border-black/25 transition-colors">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h3 className="display text-2xl font-semibold text-black">
                        Open-Source Agents
                      </h3>
                      <p className="mt-1 text-sm text-zinc-600">
                        Five production agent blueprints — free on GitHub, best run governed.
                      </p>
                    </div>
                    <RollingButton
                      variant="secondary"
                      onClick={() => onNavigate('docs')}
                      icon={<ArrowRight className="w-4 h-4" />}
                    >
                      Explore Open Source
                    </RollingButton>
                  </div>

                  {/* Interactive 5-Agent Selector */}
                  <div
                    className="mt-6 flex flex-wrap gap-2"
                    role="tablist"
                    aria-label="Open-source agents"
                  >
                    {OPEN_SOURCE_AGENTS.map((agent) => {
                      const active = agent.id === selectedAgentId;
                      return (
                        <motion.button
                          key={agent.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          whileHover={prefersReduced ? undefined : { y: -1.5 }}
                          whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                          transition={VERITY_SPRING}
                          onClick={() => setSelectedAgentId(agent.id)}
                          className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                            active
                              ? 'border-black bg-black text-white font-semibold'
                              : 'border-black/15 bg-white text-zinc-700 hover:text-black hover:border-black/40'
                          }`}
                        >
                          {agent.name}
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* Selected Agent Blueprint Panel */}
                  <div className="mt-5 rounded-2xl border border-black/10 bg-white p-5 sm:p-6 overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeAgent.id}
                        initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.2, ease: VERITY_EASE }}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="display text-lg font-semibold text-black">
                            {activeAgent.name}
                          </span>
                          <span className="font-mono text-xs text-zinc-600 font-medium">
                            {activeAgent.category}
                          </span>
                        </div>
                        <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                          {activeAgent.description}
                        </p>
                        <div className="mt-4 pt-4 border-t border-black/10 flex items-start gap-2.5 text-xs text-zinc-600">
                          <Shield className="w-4 h-4 text-black shrink-0 mt-0.5" />
                          <span>
                            <strong className="text-black font-medium">Ritvam guardrail:</strong>{' '}
                            {activeAgent.policyGuard}
                          </span>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-black/10 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-500">
                  <span>SmartRFP · PitchCraft · ContentStudio · InvoiceFlow · VerifyAgent</span>
                  <span className="font-mono">Free on GitHub · Best run governed</span>
                </div>
              </InteractiveCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 6: On-premises & GPUMonk (White canvas framing Black appliance card) */}
      <section className="py-20 sm:py-28 bg-white text-black border-t border-black/10">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-black bg-black text-white p-7 sm:p-10 lg:p-12">
              <BlackWaveBackdrop />
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <p className="font-mono text-xs uppercase tracking-[0.08em] text-zinc-400">
                    On-premises
                  </p>
                  <AnimatedText
                    as="h2"
                    className="display mt-3 text-3xl sm:text-4xl font-semibold leading-[1.08] text-white [text-wrap:balance]"
                    lines={[{ text: 'Yours. Physically.' }]}
                  />
                  <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-300">
                    Start with a focused appliance, or take the whole control plane inside your
                    building.
                  </p>
                  <div className="mt-7">
                    <RollingButton
                      variant="inverse"
                      onClick={() => onNavigate('brief')}
                      icon={<ArrowRight className="w-4 h-4" />}
                    >
                      Scope on-premises deployment
                    </RollingButton>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <InteractiveCard className="rounded-2xl border border-white/15 bg-zinc-950 p-6 hover:border-white/35 transition-colors">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs text-white">
                        Scope · AI Hardware
                      </span>
                      <AnimatedIconBadge className="inline-flex">
                        <Server className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors" />
                      </AnimatedIconBadge>
                    </div>
                    <h3 className="display mt-3 text-xl font-semibold text-white">
                      GPUMonk Infrastructure
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                      From single GPUs to full enterprise racks — GPUMonk supplies homelabs, AI
                      developers, and IT departments with factory-new hardware and official
                      manufacturer warranty. No compromises.
                    </p>
                    <div className="mt-5 pt-4 border-t border-white/15 flex items-center justify-between text-xs text-zinc-400">
                      <span className="inline-flex items-center gap-1.5">
                        <Cpu className="w-3.5 h-3.5 text-white" />
                        Air-gapped ready
                      </span>
                      <span className="font-mono">Official OEM warranty</span>
                    </div>
                  </InteractiveCard>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

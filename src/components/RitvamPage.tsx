import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Check,
  Database,
  FileCheck2,
  GitPullRequest,
  KeyRound,
  Layers,
  Lock,
  Plus,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import {
  PageRoute,
  RITVAM_CAPABILITIES,
  RITVAM_FAQS,
  RITVAM_PRINCIPLES,
  RITVAM_PROBLEMS,
} from '../data/verityData';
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

interface RitvamPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const CAPABILITY_ICONS = [
  <KeyRound className="w-5 h-5 text-black" key="model" />,
  <ShieldAlert className="w-5 h-5 text-black" key="prompt" />,
  <Database className="w-5 h-5 text-black" key="data" />,
  <Lock className="w-5 h-5 text-black" key="exec" />,
  <GitPullRequest className="w-5 h-5 text-black" key="approval" />,
  <UserCheck className="w-5 h-5 text-black" key="escalation" />,
  <Activity className="w-5 h-5 text-black" key="audit" />,
  <FileCheck2 className="w-5 h-5 text-black" key="compliance" />,
];

const PRINCIPLE_ICONS = [
  <Lock className="w-5 h-5 text-purple-300" key="arch" />,
  <ShieldCheck className="w-5 h-5 text-purple-300" key="fail" />,
  <FileCheck2 className="w-5 h-5 text-purple-300" key="persist" />,
  <Layers className="w-5 h-5 text-purple-300" key="layered" />,
];

export function RitvamPage({ onNavigate }: RitvamPageProps) {
  const prefersReduced = useReducedMotion();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  const [waitlistEmail, setWaitlistEmail] = useState('');
  const [waitlistError, setWaitlistError] = useState('');
  const [waitlistJoined, setWaitlistJoined] = useState(false);

  const openWaitlist = () => {
    setWaitlistOpen(true);
    window.setTimeout(() => {
      const el = document.getElementById('ritvam-waitlist');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 60);
  };

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(waitlistEmail.trim())) {
      setWaitlistError('Please enter a valid enterprise email address.');
      return;
    }
    setWaitlistError('');
    setWaitlistJoined(true);
  };

  return (
    <div className="bg-white text-black">
      {/* Section 1: Ritvam Hero (Black with animated monochrome wave backdrop) */}
      <section className="relative overflow-hidden bg-black text-white pt-28 pb-20 sm:pt-36 sm:pb-28">
        <BlackWaveBackdrop />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_88%_12%,rgba(168,85,247,0.22)_0%,transparent_48%)]"
        />

        <div className="relative mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: VERITY_EASE }}
              className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-zinc-950/80 px-4 py-1.5"
            >
              <span className="eyebrow text-zinc-300">Governance</span>
              <span className="h-1 w-1 rounded-full bg-purple-400" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-purple-200 font-semibold">
                Beta
              </span>
            </motion.div>

            <AnimatedText
              as="h1"
              immediate
              delay={0.05}
              lines={[
                { text: 'AI Governance' },
                { text: 'Without Bottlenecks.', className: 'text-zinc-400' },
              ]}
              className="display text-[clamp(2.55rem,5.8vw,4.75rem)] font-semibold leading-[1.02] text-white [text-wrap:balance]"
            />

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: VERITY_EASE }}
              className="mx-auto mt-6 max-w-2xl text-base sm:text-[19px] leading-relaxed text-zinc-300"
            >
              Ritvam is THQ.Digital&apos;s governance plane — centralised control over every AI
              agent, model call, and automated action in your enterprise, with the audit trail to
              prove it.
            </motion.p>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: VERITY_EASE }}
              className="mt-4 font-mono text-xs text-zinc-400 tracking-wide"
            >
              Built for BFSI, legal, and regulated buyers.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: VERITY_EASE }}
              className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
            >
              <RollingButton
                variant="inverse"
                onClick={openWaitlist}
                icon={<ArrowRight className="w-4 h-4" />}
              >
                Join Waiting List
              </RollingButton>
              <RollingButton variant="secondary-dark" onClick={() => onNavigate('brief')}>
                Request Demo
              </RollingButton>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 2: Control at the Centre (White) */}
      <section className="py-20 sm:py-28 bg-white text-black border-t border-black/10">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="eyebrow text-zinc-500">Control at the Centre</p>
              <AnimatedText
                as="h2"
                lines={[
                  { text: 'Set guardrails once.' },
                  { text: 'Enforce everywhere.', className: 'text-zinc-500' },
                ]}
                className="display mt-3 text-3xl sm:text-4xl lg:text-[2.9rem] font-semibold leading-[1.08] text-black [text-wrap:balance]"
              />
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-600">
                Ritvam sits at the enforcement layer — not as a suggestion that agents can ignore,
                but as a mandatory chokepoint in front of every LLM call. Every policy, every audit
                log, one place.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {RITVAM_CAPABILITIES.map((cap, idx) => (
              <Reveal key={cap.id} delay={idx * 0.04} className="flex">
                <InteractiveCard className="flex flex-col justify-between w-full rounded-3xl border border-black/10 bg-zinc-50/70 p-6 hover:border-black/35 hover:bg-white transition-colors">
                  <div>
                    <div className="flex items-center justify-between">
                      <AnimatedIconBadge className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 bg-white">
                        {CAPABILITY_ICONS[idx]}
                      </AnimatedIconBadge>
                      <span className="font-mono text-xs text-zinc-500 tnum">0{idx + 1}</span>
                    </div>
                    <h3 className="display mt-5 text-lg font-semibold text-black">{cap.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600">{cap.description}</p>
                  </div>
                </InteractiveCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Design Principles (Black with moving wave backdrop) */}
      <section className="relative overflow-hidden py-20 sm:py-28 bg-black text-white border-t border-white/15">
        <BlackWaveBackdrop />
        <div className="relative mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="eyebrow text-zinc-400">Design Principles</p>
              <AnimatedText
                as="h2"
                lines={[
                  { text: 'Governance that holds up' },
                  { text: "under a buyer's security review.", className: 'text-zinc-400' },
                ]}
                className="display mt-3 text-3xl sm:text-4xl lg:text-[2.9rem] font-semibold leading-[1.08] text-white [text-wrap:balance]"
              />
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-300">
                These are not aspirational statements. They are the architectural constraints that
                make Ritvam credible to a CISO.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {RITVAM_PRINCIPLES.map((principle, idx) => (
              <Reveal key={principle.id} delay={idx * 0.06} className="flex">
                <InteractiveCard className="relative overflow-hidden flex flex-col justify-between w-full rounded-3xl border border-white/15 bg-zinc-950/90 p-7 sm:p-8 hover:border-white/35 transition-colors">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_96%_4%,rgba(168,85,247,0.22)_0%,transparent_58%)]"
                  />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-3">
                      <AnimatedIconBadge className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-black">
                        {PRINCIPLE_ICONS[idx]}
                      </AnimatedIconBadge>
                      <span className="font-mono text-xs text-zinc-400 tnum">
                        Principle 0{idx + 1}
                      </span>
                    </div>
                    <h3 className="display mt-6 text-xl sm:text-2xl font-semibold text-white">
                      {principle.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-zinc-300">
                      {principle.description}
                    </p>
                  </div>
                </InteractiveCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: The Problem (White) */}
      <section className="py-20 sm:py-28 bg-white text-black border-t border-black/10">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <Reveal className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="eyebrow text-zinc-500">The Problem</p>
                <AnimatedText
                  as="h2"
                  lines={[
                    { text: 'Shadow AI is already' },
                    { text: 'inside your enterprise.', className: 'text-zinc-500' },
                  ]}
                  className="display mt-3 text-3xl sm:text-4xl lg:text-[2.9rem] font-semibold leading-[1.08] text-black [text-wrap:balance]"
                />

                <ul className="mt-8 space-y-4">
                  {RITVAM_PROBLEMS.map((problem, idx) => (
                    <motion.li
                      key={problem}
                      whileHover={prefersReduced ? undefined : { x: 4 }}
                      transition={VERITY_SPRING}
                      className="group flex items-start gap-4 rounded-2xl border border-black/10 bg-zinc-50 p-5 hover:border-black/25 hover:bg-white transition-colors"
                    >
                      <AnimatedIconBadge className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-black/10 bg-white">
                        <AlertTriangle className="w-4 h-4 text-black" />
                      </AnimatedIconBadge>
                      <div>
                        <span className="font-mono text-[11px] text-zinc-500 tnum">
                          0{idx + 1}
                        </span>
                        <p className="mt-0.5 text-sm sm:text-base font-medium text-black">
                          {problem}
                        </p>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5 flex">
              <InteractiveCard className="relative overflow-hidden flex flex-col justify-between w-full rounded-3xl border border-black bg-black text-white p-8 sm:p-10 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.38)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_96%_4%,rgba(168,85,247,0.58)_0%,rgba(126,34,206,0.24)_36%,transparent_68%)]"
                />
                <div className="relative z-10">
                  <AnimatedIconBadge className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-zinc-900">
                    <ShieldCheck className="w-5 h-5 text-white" />
                  </AnimatedIconBadge>
                  <p className="mt-6 font-mono text-xs uppercase tracking-[0.08em] text-purple-200">
                    Ritvam · Enforcement Layer
                  </p>
                  <h3 className="display mt-3 text-2xl sm:text-3xl font-semibold leading-tight text-white [text-wrap:balance]">
                    Ritvam restores governance without slowing innovation.
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                    Deploy deterministic guardrails, tenant-scoped access control, and two-year
                    immutable audit trails in front of every model and agent.
                  </p>
                </div>

                <div className="relative z-10 mt-8 pt-6 border-t border-white/15">
                  <RollingButton
                    variant="inverse"
                    className="w-full"
                    onClick={() => onNavigate('brief')}
                    icon={<ArrowRight className="w-4 h-4" />}
                  >
                    Secure your AI
                  </RollingButton>
                </div>
              </InteractiveCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 5: Waiting List & Demo CTA (Black with moving wave backdrop) */}
      <section
        id="ritvam-waitlist"
        className="relative overflow-hidden py-20 sm:py-28 bg-black text-white border-t border-white/15"
      >
        <BlackWaveBackdrop />
        <div className="relative mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <p className="eyebrow text-zinc-400">Governance Beta</p>
            <AnimatedText
              as="h2"
              lines={[
                { text: 'Govern every model, agent, and workflow' },
                { text: 'from one control plane.', className: 'text-zinc-400' },
              ]}
              className="display mx-auto mt-3 max-w-3xl text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.06] text-white [text-wrap:balance]"
            />
            <p className="mx-auto mt-4 max-w-2xl text-base text-zinc-300">
              Join the beta to gain early visibility and control over your enterprise AI ecosystem.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <RollingButton
                variant="inverse"
                onClick={() => setWaitlistOpen(true)}
                icon={<ArrowRight className="w-4 h-4" />}
              >
                Join Waiting List
              </RollingButton>
              <RollingButton variant="secondary-dark" onClick={() => onNavigate('brief')}>
                Request Demo
              </RollingButton>
            </div>

            <AnimatePresence>
              {waitlistOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.22, ease: VERITY_EASE }}
                  className="mx-auto mt-8 max-w-md rounded-2xl border border-white/20 bg-zinc-950/90 p-5 text-left"
                >
                  {waitlistJoined ? (
                    <div className="flex items-center gap-3 text-sm text-white">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-black">
                        <Check className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="font-semibold">You&apos;re on the Ritvam Beta waiting list.</p>
                        <p className="text-xs text-zinc-400">
                          Confirmation queued for {waitlistEmail}.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleWaitlistSubmit} noValidate className="space-y-3">
                      <label
                        htmlFor="ritvam-waitlist-email"
                        className="block font-mono text-xs text-zinc-300"
                      >
                        Enter work email to reserve Beta access
                      </label>
                      <div className="flex flex-col sm:flex-row gap-2.5">
                        <input
                          id="ritvam-waitlist-email"
                          type="email"
                          value={waitlistEmail}
                          onChange={(e) => setWaitlistEmail(e.target.value)}
                          placeholder="ciso@enterprise.com"
                          className="flex-1 rounded-full border border-white/20 bg-black px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-white"
                        />
                        <RollingButton type="submit" variant="inverse">
                          Reserve Spot
                        </RollingButton>
                      </div>
                      {waitlistError && (
                        <p role="alert" className="text-xs text-zinc-300">
                          {waitlistError}
                        </p>
                      )}
                    </form>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </Reveal>
        </div>
      </section>

      {/* Section 6: Frequently Asked Questions (White) */}
      <section className="py-20 sm:py-28 bg-white text-black border-t border-black/10">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow text-zinc-500">Frequently Asked Questions</p>
              <AnimatedText
                as="h2"
                lines={[{ text: 'Everything you need to know about the THQ.Digital platform.' }]}
                className="display mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.08] text-black [text-wrap:balance]"
              />
            </Reveal>

            <div className="lg:col-span-7 divide-y divide-black/10 border-y border-black/10">
              {RITVAM_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer group"
                    >
                      <span className="font-display text-base sm:text-lg font-medium text-black group-hover:text-zinc-600 transition-colors">
                        {faq.question}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        whileHover={prefersReduced ? undefined : { scale: 1.08 }}
                        whileTap={prefersReduced ? undefined : { scale: 0.92 }}
                        transition={VERITY_SPRING}
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                          isOpen
                            ? 'bg-black text-white border-black'
                            : 'border-black/15 text-zinc-700 group-hover:border-black/40'
                        }`}
                      >
                        <Plus className="w-4 h-4" />
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25, ease: VERITY_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="pb-5 pr-8 text-sm sm:text-base leading-relaxed text-zinc-600">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

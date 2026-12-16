import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Activity,
  ArrowRight,
  BookOpen,
  Brain,
  Check,
  Cloud,
  Database,
  FileSearch,
  GitMerge,
  Layers,
  MessageSquare,
  Network,
  Plus,
  RefreshCw,
  Server,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import {
  ENTERPRISE_INTEGRATIONS,
  PageRoute,
  SUTRA_FAQS,
  SUTRA_FLOWS,
  SUTRA_INTEGRATIONS,
  SUTRA_OUTCOMES,
  SUTRA_PLANES,
  SUTRA_PROBLEMS,
} from '../data/verityData';
import { EnterpriseGlyph } from './BrandIcons';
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

interface SutraPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const PLANE_ICONS = [
  <BookOpen className="w-5 h-5 text-black" key="knowledge" />,
  <Brain className="w-5 h-5 text-black" key="memory" />,
  <Activity className="w-5 h-5 text-black" key="telemetry" />,
];

const FLOW_ICONS = [
  <GitMerge className="w-5 h-5 text-white" key="ingest" />,
  <Network className="w-5 h-5 text-white" key="mcp" />,
  <Server className="w-5 h-5 text-white" key="serve" />,
];

const INTEGRATION_ICONS = [
  <Users className="w-5 h-5 text-black" key="crm" />,
  <Database className="w-5 h-5 text-black" key="erp" />,
  <Cloud className="w-5 h-5 text-black" key="cloud" />,
  <MessageSquare className="w-5 h-5 text-black" key="comms" />,
];

const OUTCOME_ICONS = [
  <Layers className="w-5 h-5 text-white" key="silos" />,
  <GitMerge className="w-5 h-5 text-white" key="workflows" />,
  <Sparkles className="w-5 h-5 text-white" key="grounded" />,
  <ShieldCheck className="w-5 h-5 text-white" key="compliance" />,
  <FileSearch className="w-5 h-5 text-white" key="institutional" />,
  <RefreshCw className="w-5 h-5 text-white" key="continuous" />,
];

export function SutraPage({ onNavigate }: SutraPageProps) {
  const prefersReduced = useReducedMotion();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showAllConnectors, setShowAllConnectors] = useState(false);
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  const [waitlistEmail, setWaitlistEmail] = useState('');
  const [waitlistError, setWaitlistError] = useState('');
  const [waitlistJoined, setWaitlistJoined] = useState(false);

  const openWaitlist = () => {
    setWaitlistOpen(true);
    window.setTimeout(() => {
      const el = document.getElementById('sutra-waitlist');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 60);
  };

  const scrollToArchitecture = () => {
    const el = document.getElementById('sutra-planes');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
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
      {/* Section 1: Sutra Hero (Black with animated monochrome wave backdrop) */}
      <section className="relative overflow-hidden bg-black text-white min-h-[100vh] flex items-center pt-28 pb-20 sm:pt-32 sm:pb-24">
        <BlackWaveBackdrop />

        <div className="relative mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: VERITY_EASE }}
              className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-black px-4 py-1.5"
            >
              <span className="eyebrow text-white">Sutra</span>
              <span className="h-1 w-1 rounded-full bg-white" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-white font-semibold">
                Beta
              </span>
            </motion.div>

            <AnimatedText
              as="h1"
              immediate
              delay={0.05}
              lines={[
                { text: 'AI Is Only As Smart' },
                { text: 'As Its Context.', className: 'text-white' },
              ]}
              className="display text-[clamp(2.55rem,5.8vw,4.75rem)] font-semibold leading-[1.02] text-white [text-wrap:balance]"
            />

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: VERITY_EASE }}
              className="mx-auto mt-6 max-w-2xl text-base sm:text-[19px] leading-relaxed text-white"
            >
              Sutra is Clarity2Cloud&apos;s context and memory layer — the substrate every agent, AI
              worker, and Ritvam reads from to act on real enterprise context, not generic model
              assumptions.
            </motion.p>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: VERITY_EASE }}
              className="mt-4 font-mono text-xs text-white tracking-wide"
            >
              Ritvam governs. MIRA infers. Sutra connects.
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
              <RollingButton variant="secondary-dark" onClick={scrollToArchitecture}>
                Explore the Architecture
              </RollingButton>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 2: Three planes. One tenant-isolated store. (White) */}
      <section id="sutra-planes" className="py-20 sm:py-28 bg-white text-black border-t border-black/10">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="eyebrow text-black">Context Substrate</p>
              <AnimatedText
                as="h2"
                lines={[
                  { text: 'Three planes.' },
                  { text: 'One tenant-isolated store.', className: 'text-black' },
                ]}
                className="display mt-3 text-3xl sm:text-4xl lg:text-[2.9rem] font-semibold leading-[1.08] text-black [text-wrap:balance]"
              />
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-black">
                The same underlying data serves all three planes. The planes describe how it is used
                — for retrieval, for memory, for analytics — not where it lives.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SUTRA_PLANES.map((plane, idx) => (
              <Reveal key={plane.id} delay={idx * 0.06} className="flex">
                <InteractiveCard className="relative overflow-hidden flex flex-col justify-between w-full rounded-3xl border border-black/15 bg-white p-7 sm:p-8 hover:border-black/40 transition-colors">
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-3">
                      <AnimatedIconBadge className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/15 bg-white">
                        {PLANE_ICONS[idx]}
                      </AnimatedIconBadge>
                      <span className="font-mono text-xs text-black tnum">
                        {plane.priority}
                      </span>
                    </div>
                    <h3 className="display mt-6 text-xl font-semibold text-black">{plane.title}</h3>
                    <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-black">
                      {plane.description}
                    </p>
                  </div>
                </InteractiveCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Data Flows — Three flows. Three distinct mechanisms. (Black with moving wave backdrop) */}
      <section className="relative overflow-hidden py-20 sm:py-28 bg-black text-white border-t border-white/15">
        <BlackWaveBackdrop />
        <div className="relative mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="eyebrow text-white">Data Flows</p>
              <AnimatedText
                as="h2"
                lines={[
                  { text: 'Three flows.' },
                  { text: 'Three distinct mechanisms.', className: 'text-white' },
                ]}
                className="display mt-3 text-3xl sm:text-4xl lg:text-[2.9rem] font-semibold leading-[1.08] text-white [text-wrap:balance]"
              />
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-white">
                Conflating these — in particular, routing all data through one channel — is the most
                common way a context layer goes wrong.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SUTRA_FLOWS.map((flow, idx) => (
              <Reveal key={flow.id} delay={idx * 0.06} className="flex">
                <InteractiveCard className="relative overflow-hidden flex flex-col justify-between w-full rounded-3xl border border-white/20 bg-black p-7 sm:p-8 hover:border-white/45 transition-colors">
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-3">
                      <AnimatedIconBadge className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-black">
                        {FLOW_ICONS[idx]}
                      </AnimatedIconBadge>
                      <span className="font-mono text-xs text-white tnum">{flow.step}</span>
                    </div>
                    <p className="mt-6 font-mono text-xs text-white">{flow.mechanism}</p>
                    <h3 className="display mt-1.5 text-xl font-semibold text-white">
                      {flow.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-white">
                      {flow.description}
                    </p>
                  </div>
                </InteractiveCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Integrations — Third-party connectors live inside Sutra. (White) */}
      <section className="py-20 sm:py-28 bg-white text-black border-t border-black/10">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="max-w-3xl">
                <p className="eyebrow text-black">Integrations</p>
                <AnimatedText
                  as="h2"
                  lines={[
                    { text: 'Third-party connectors' },
                    { text: 'live inside Sutra.', className: 'text-black' },
                  ]}
                  className="display mt-3 text-3xl sm:text-4xl lg:text-[2.9rem] font-semibold leading-[1.08] text-black [text-wrap:balance]"
                />
                <p className="mt-4 text-base sm:text-lg leading-relaxed text-black">
                  Sutra’s MCP federation is how CRM, ERP, cloud, and communication tools connect to
                  the platform — integrations are a capability of the intelligence layer, not a
                  separate product.
                </p>
              </div>
              <RollingButton
                variant="secondary"
                onClick={() => setShowAllConnectors((prev) => !prev)}
                icon={<ArrowRight className="w-4 h-4" />}
              >
                {showAllConnectors ? 'Hide all connectors' : 'See all connectors'}
              </RollingButton>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SUTRA_INTEGRATIONS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05} className="flex">
                <InteractiveCard className="flex flex-col justify-between w-full rounded-3xl border border-black/15 bg-white p-6 hover:border-black/40 transition-colors">
                  <div>
                    <AnimatedIconBadge className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/15 bg-white">
                      {INTEGRATION_ICONS[idx]}
                    </AnimatedIconBadge>
                    <h3 className="display mt-5 text-lg font-semibold text-black">
                      {item.category}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-black">{item.systems}</p>
                  </div>
                </InteractiveCard>
              </Reveal>
            ))}
          </div>

          <AnimatePresence>
            {showAllConnectors && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.28, ease: VERITY_EASE }}
                className="overflow-hidden"
              >
                <div className="mt-8 rounded-3xl border border-black/15 bg-white p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-black/15">
                    <div>
                      <p className="font-display text-base font-semibold text-black">
                        MCP Federated Connector Directory
                      </p>
                      <p className="text-xs text-black">
                        Live query connectors governed by tenant-level Ritvam policies.
                      </p>
                    </div>
                    <RollingButton variant="primary" onClick={() => onNavigate('brief')}>
                      Request Custom Connector
                    </RollingButton>
                  </div>
                  <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                    {ENTERPRISE_INTEGRATIONS.map((system) => (
                      <div
                        key={system}
                        className="flex items-center gap-2.5 rounded-2xl border border-black/15 bg-white px-3.5 py-2.5"
                      >
                        <EnterpriseGlyph name={system} className="w-4 h-4 shrink-0" />
                        <span className="font-display text-xs font-medium text-black truncate">
                          {system}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Section 5: Organisational Value — What Sutra does for your organisation. (Black with moving wave backdrop) */}
      <section className="relative overflow-hidden py-20 sm:py-28 bg-black text-white border-t border-white/15">
        <BlackWaveBackdrop />
        <div className="relative mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="eyebrow text-white">Organisational Value</p>
              <AnimatedText
                as="h2"
                lines={[
                  { text: 'What Sutra does' },
                  { text: 'for your organisation.', className: 'text-white' },
                ]}
                className="display mt-3 text-3xl sm:text-4xl lg:text-[2.9rem] font-semibold leading-[1.08] text-white [text-wrap:balance]"
              />
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-white">
                Sutra is not an agent capability — it is infrastructure for the entire enterprise.
                These are the outcomes it delivers at the organisational level.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SUTRA_OUTCOMES.map((outcome, idx) => (
              <Reveal key={outcome.id} delay={idx * 0.05} className="flex">
                <InteractiveCard className="relative overflow-hidden flex flex-col justify-between w-full rounded-3xl border border-white/20 bg-black p-7 hover:border-white/45 transition-colors">
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-3">
                      <AnimatedIconBadge className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-black">
                        {OUTCOME_ICONS[idx]}
                      </AnimatedIconBadge>
                      <span className="font-mono text-xs text-white tnum">0{idx + 1}</span>
                    </div>
                    <h3 className="display mt-5 text-xl font-semibold text-white">
                      {outcome.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-white">
                      {outcome.description}
                    </p>
                  </div>
                </InteractiveCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Why This Matters — Generic AI gives generic outcomes. (White) */}
      <section className="py-20 sm:py-28 bg-white text-black border-t border-black/10">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <Reveal className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="eyebrow text-black">Why This Matters</p>
                <AnimatedText
                  as="h2"
                  lines={[
                    { text: 'Generic AI gives' },
                    { text: 'generic outcomes.', className: 'text-black' },
                  ]}
                  className="display mt-3 text-3xl sm:text-4xl lg:text-[2.9rem] font-semibold leading-[1.08] text-black [text-wrap:balance]"
                />
                <p className="mt-4 font-mono text-xs uppercase tracking-[0.08em] text-black">
                  Without a context substrate:
                </p>

                <ul className="mt-5 space-y-3.5">
                  {SUTRA_PROBLEMS.map((problem) => (
                    <motion.li
                      key={problem}
                      whileHover={prefersReduced ? undefined : { x: 4 }}
                      transition={VERITY_SPRING}
                      className="group flex items-start gap-4 rounded-2xl border border-black/15 bg-white p-4 sm:p-5 hover:border-black/40 transition-colors"
                    >
                      <AnimatedIconBadge className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-black/15 bg-white">
                        <X className="w-4 h-4 text-black" />
                      </AnimatedIconBadge>
                      <p className="mt-1 text-sm sm:text-base font-medium text-black">{problem}</p>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5 flex">
              <InteractiveCard className="relative overflow-hidden flex flex-col justify-between w-full rounded-3xl border border-black bg-black text-white p-8 sm:p-10 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.38)]">
                <div className="relative z-10">
                  <AnimatedIconBadge className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-black">
                    <Database className="w-5 h-5 text-white" />
                  </AnimatedIconBadge>
                  <p className="mt-6 font-mono text-xs uppercase tracking-[0.08em] text-white">
                    Sutra · Context &amp; Memory Layer
                  </p>
                  <h3 className="display mt-3 text-2xl sm:text-3xl font-semibold leading-tight text-white [text-wrap:balance]">
                    With Sutra, AI becomes operationally real.
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-white">
                    Connect semantic retrieval, entity memory graphs, and MCP federated queries so
                    every agent and Ritvam control acts on shared enterprise truth.
                  </p>
                </div>

                <div className="relative z-10 mt-8 pt-6 border-t border-white/20">
                  <RollingButton
                    variant="inverse"
                    className="w-full"
                    onClick={openWaitlist}
                    icon={<ArrowRight className="w-4 h-4" />}
                  >
                    Join Waiting List
                  </RollingButton>
                </div>
              </InteractiveCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 7: Waiting List CTA (Black with moving wave backdrop) */}
      <section
        id="sutra-waitlist"
        className="relative overflow-hidden py-20 sm:py-28 bg-black text-white border-t border-white/15"
      >
        <BlackWaveBackdrop />
        <div className="relative mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <p className="eyebrow text-white">Sutra Beta</p>
            <AnimatedText
              as="h2"
              lines={[
                { text: 'Turn enterprise knowledge into' },
                { text: 'the substrate every agent reads.', className: 'text-white' },
              ]}
              className="display mx-auto mt-3 max-w-3xl text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.06] text-white [text-wrap:balance]"
            />
            <p className="mx-auto mt-4 max-w-2xl text-base text-white">
              See how Sutra connects your systems to power governed, context-aware AI workflows.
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
                Request Architecture Brief
              </RollingButton>
            </div>

            <AnimatePresence>
              {waitlistOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.22, ease: VERITY_EASE }}
                  className="mx-auto mt-8 max-w-md rounded-2xl border border-white/25 bg-black p-5 text-left"
                >
                  {waitlistJoined ? (
                    <div className="flex items-center gap-3 text-sm text-white">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-black">
                        <Check className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="font-semibold">You&apos;re on the Sutra Beta waiting list.</p>
                        <p className="text-xs text-white">
                          Confirmation queued for {waitlistEmail}.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleWaitlistSubmit} noValidate className="space-y-3">
                      <label
                        htmlFor="sutra-waitlist-email"
                        className="block font-mono text-xs text-white"
                      >
                        Enter work email to reserve Sutra Beta access
                      </label>
                      <div className="flex flex-col sm:flex-row gap-2.5">
                        <input
                          id="sutra-waitlist-email"
                          type="email"
                          value={waitlistEmail}
                          onChange={(e) => setWaitlistEmail(e.target.value)}
                          placeholder="architect@enterprise.com"
                          className="flex-1 rounded-full border border-white/25 bg-black px-4 py-2.5 text-sm text-white placeholder:text-white/60 focus:outline-none focus:border-white"
                        />
                        <RollingButton type="submit" variant="inverse">
                          Reserve Spot
                        </RollingButton>
                      </div>
                      {waitlistError && (
                        <p role="alert" className="text-xs text-white">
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

      {/* Section 8: Frequently Asked Questions (White) */}
      <section className="py-20 sm:py-28 bg-white text-black border-t border-black/10">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow text-black">Frequently Asked Questions</p>
              <AnimatedText
                as="h2"
                lines={[{ text: 'Everything you need to know about the Clarity2Cloud platform.' }]}
                className="display mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.08] text-black [text-wrap:balance]"
              />
            </Reveal>

            <div className="lg:col-span-7 divide-y divide-black/15 border-y border-black/15">
              {SUTRA_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer group"
                    >
                      <span className="font-display text-base sm:text-lg font-medium text-black group-hover:text-black/70 transition-colors">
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
                            : 'border-black/20 text-black group-hover:border-black'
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
                          <p className="pb-5 pr-8 text-sm sm:text-base leading-relaxed text-black">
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

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, Plus, ShieldCheck } from 'lucide-react';
import {
  BLOG_POSTS,
  BlogPost,
  INSIGHTS_FAQS,
  DEPLOYMENT_MODELS,
  OPEN_SOURCE_AGENTS,
  PageRoute,
  CHANGELOG_ENTRIES,
} from '../data/verityData';
import {
  AnimatedText,
  InteractiveCard,
  Reveal,
  RollingButton,
  VERITY_EASE,
  VERITY_SPRING,
} from './MotionPrimitives';
import { BottomCta } from './FaqAndFooter';

interface BlogPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function InsightsSection({ onNavigate }: BlogPageProps) {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const prefersReduced = useReducedMotion();

  if (selectedPost) {
    return (
      <div className="py-12 bg-white text-black">
        <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8 pb-10">
          <button
            type="button"
            onClick={() => setSelectedPost(null)}
            className="inline-flex items-center gap-2 text-sm font-medium text-black hover:text-zinc-600 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to all insights
          </button>
          <div className="mt-6 flex items-center gap-2.5 text-xs text-black font-mono">
            <span>{selectedPost.date}</span>
            <span aria-hidden="true">·</span>
            <span>{selectedPost.readTime}</span>
          </div>
          <h2 className="display mt-3 text-2xl sm:text-3xl font-semibold leading-[1.08] text-black [text-wrap:balance]">
            {selectedPost.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-black">{selectedPost.excerpt}</p>
          <div className="mt-8 pt-6 border-t border-black/15 space-y-5 text-base sm:text-[17px] leading-relaxed text-black">
            {selectedPost.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <section id="insights" className="py-20 sm:py-28 bg-white text-black border-t border-black/10">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-14 border-b border-black/10 text-left">
            <div className="lg:col-span-7">
              <p className="eyebrow text-black">Insights &amp; Perspectives</p>
              <AnimatedText
                as="h2"
                immediate
                lines={[
                  { text: 'Practical guidance for' },
                  { text: 'enterprise AI adoption.' },
                ]}
                className="display mt-3 text-3xl sm:text-4xl lg:text-[2.95rem] font-semibold leading-[1.06] text-black [text-wrap:balance]"
              />
            </div>

            <div className="lg:col-span-5 flex flex-col items-start gap-4">
              <p className="text-lg sm:text-[1.2rem] text-zinc-700 leading-relaxed">
                Frameworks, architecture guides, and strategic perspectives on AI readiness, cloud
                economics, and data sovereignty — written by our consulting practitioners.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Featured Insights */}
        <div className="mt-16">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-4 border-b border-black/10 text-left">
              <div>
                <p className="eyebrow text-black">Featured Insights</p>
                <AnimatedText
                  as="h3"
                  lines={[{ text: 'Field guides, architecture briefs & compliance frameworks.' }]}
                  className="display mt-2 text-2xl sm:text-3xl font-semibold text-black"
                />
              </div>
              <p className="text-base text-zinc-600 max-w-sm text-left md:text-right leading-relaxed">
                Actionable blueprints authored by our engineering and advisory teams.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BLOG_POSTS.map((post, idx) => (
              <Reveal key={post.slug} delay={idx * 0.06} className="flex">
                <InteractiveCard
                  onClick={() => setSelectedPost(post)}
                  className="w-full rounded-3xl border border-black/15 bg-white p-7 sm:p-8 hover:border-black/40 transition-colors flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono text-black">
                      <span>{post.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h4 className="display mt-4 text-xl font-semibold text-black [text-wrap:balance]">
                      {post.title}
                    </h4>
                    <p className="mt-3 text-base leading-relaxed text-black">{post.excerpt}</p>
                  </div>
                  <div className="mt-7 pt-5 border-t border-black/15 flex items-center justify-between text-sm font-medium text-black">
                    <span className="font-mono text-xs">By Consulting Practice</span>
                    <span className="inline-flex items-center gap-1.5 group-hover:underline">
                      Read Guide{' '}
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </InteractiveCard>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Frequently Asked Questions (AEO Answer Section) */}
        <div className="mt-24 pt-16 border-t border-black/15">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow text-black">Frequently Asked Questions</p>
              <AnimatedText
                as="h3"
                lines={[{ text: 'Clarity on what we do, and how.' }]}
                className="display mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.08] text-black [text-wrap:balance]"
              />
            </Reveal>

            <div className="lg:col-span-7 divide-y divide-black/15 border-y border-black/15">
              {INSIGHTS_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question}>
                    <motion.button
                      type="button"
                      aria-expanded={isOpen}
                      whileHover={prefersReduced ? undefined : { x: 3 }}
                      transition={VERITY_SPRING}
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
                    </motion.button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25, ease: VERITY_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="pb-5 pr-8 text-base sm:text-[17px] leading-relaxed text-black">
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

        {/* Planning an enterprise AI initiative? — Scroll Zoom-In Reveal Banner */}
        <PlanningCtaBanner onNavigate={onNavigate} prefersReduced={!!prefersReduced} />
      </div>
    </section>
  );
}

export function BlogPage({ onNavigate }: BlogPageProps) {
  return <InsightsSection onNavigate={onNavigate} />;
}

export function BriefRequestPage({ onNavigate }: BlogPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [deployment, setDeployment] = useState(DEPLOYMENT_MODELS[1].name);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid enterprise email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section className="pt-24 pb-16 sm:pt-28 sm:pb-24 bg-white text-black">
      <div className="mx-auto max-w-2xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <p className="eyebrow text-black">Architecture Brief</p>
          <h1 className="display mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold text-black [text-wrap:balance]">
            Request a tailored architecture brief.
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-black">
            Governance, context, and sovereign inference mapped to your environment — or email{' '}
            <a href="mailto:support@clarity2cloud.com" className="text-black font-semibold underline hover:text-zinc-700">
              support@clarity2cloud.com
            </a>
            .
          </p>
        </Reveal>

        {submitted ? (
          <div className="mt-10 rounded-3xl border border-black bg-black text-white p-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-black">
              <Check className="w-6 h-6" />
            </div>
            <h2 className="display mt-5 text-2xl font-semibold text-white">
              Architecture brief request received
            </h2>
            <p className="mt-2 text-sm text-white max-w-md mx-auto">
              Thank you, {name}. Our solutions architecture team will prepare a {deployment} brief
              for <span className="font-semibold text-white">{email}</span>.
            </p>
            <div className="mt-7 flex justify-center">
              <RollingButton variant="inverse" onClick={() => onNavigate('home')}>
                Return to home
              </RollingButton>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-10 rounded-3xl border border-black/15 bg-white p-6 sm:p-8 space-y-5"
          >
            {error && (
              <div
                role="alert"
                className="rounded-xl border border-black bg-black px-4 py-3 text-sm text-white font-medium"
              >
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="brief-name"
                  className="block text-xs font-medium text-black mb-2"
                >
                  Full name
                </label>
                <input
                  id="brief-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Rohan Mehta"
                  className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-black/40 focus:outline-none focus:border-black"
                />
              </div>
              <div>
                <label
                  htmlFor="brief-email"
                  className="block text-xs font-medium text-black mb-2"
                >
                  Work email
                </label>
                <input
                  id="brief-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="rohan@enterprise-bank.in"
                  className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-black/40 focus:outline-none focus:border-black"
                />
              </div>
            </div>

            <div>
              <span className="block text-xs font-medium text-black mb-2">
                Target deployment model
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {DEPLOYMENT_MODELS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setDeployment(m.name)}
                    className={`rounded-full border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                      deployment === m.name
                        ? 'border-black bg-black text-white'
                        : 'border-black/15 bg-white text-black hover:border-black'
                    }`}
                  >
                    {m.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="brief-notes"
                className="block text-xs font-medium text-black mb-2"
              >
                Environment &amp; compliance scope
              </label>
              <textarea
                id="brief-notes"
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Regulatory frameworks, systems to index via Sutra, or GPUMonk hardware needs..."
                className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-black/40 focus:outline-none focus:border-black"
              />
            </div>

            <RollingButton
              type="submit"
              variant="primary"
              className="w-full"
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Request Architecture Brief
            </RollingButton>
          </form>
        )}
      </div>
    </section>
  );
}

export function ChangelogPage({ onNavigate }: BlogPageProps) {
  return (
    <div className="bg-white text-black">
      <section className="pt-24 pb-16 sm:pt-28 sm:pb-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <p className="eyebrow text-black">Changelog</p>
            <h1 className="display mt-3 text-4xl sm:text-5xl font-semibold text-black [text-wrap:balance]">
              Control plane releases
            </h1>
            <p className="mt-4 text-lg sm:text-[1.2rem] text-black leading-relaxed">
              Updates across Ritvam, Sutra, MIRA, and our open-source agent suite.
            </p>
          </Reveal>

          <div className="mt-14 space-y-12 border-t border-black/15 pt-12">
            {CHANGELOG_ENTRIES.map((entry, idx) => (
              <Reveal key={entry.id} delay={idx * 0.06}>
                <article className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-12 border-b border-black/15 last:border-b-0">
                  <div className="md:col-span-4">
                    <p className="font-mono text-xs text-black font-semibold">{entry.release}</p>
                    <p className="mt-1.5 text-sm font-medium text-black">{entry.date}</p>
                    <h2 className="display mt-2 text-xl font-semibold text-black">
                      {entry.title}
                    </h2>
                  </div>
                  <div className="md:col-span-8">
                    <h3 className="display text-lg font-semibold text-black">
                      {entry.headline}
                    </h3>
                    <p className="mt-2 text-base sm:text-[17px] leading-relaxed text-black">
                      {entry.summary}
                    </p>
                    <ul className="mt-5 space-y-2.5">
                      {entry.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-sm text-black">
                          <Check className="w-4 h-4 text-black shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <BottomCta onNavigate={onNavigate} />
    </div>
  );
}

export function DashboardPage({ onNavigate }: BlogPageProps) {
  const [envFilter, setEnvFilter] = useState<'All' | 'Private VPC' | 'On-Premises'>('All');

  const auditLogs = [
    {
      id: 'AUD-44901',
      agent: 'VerifyAgent',
      env: 'Private VPC',
      action: 'KYC dossier cross-check · Ritvam exit guardrail passed',
      latency: '312ms',
    },
    {
      id: 'AUD-44900',
      agent: 'InvoiceFlow',
      env: 'On-Premises',
      action: 'SAP PO reconciliation · Treasury threshold approval queued',
      latency: '284ms',
    },
    {
      id: 'AUD-44899',
      agent: 'SmartRFP',
      env: 'Private VPC',
      action: 'Sutra retrieval (4 policy records) · MIRA routed India-West',
      latency: '418ms',
    },
    {
      id: 'AUD-44898',
      agent: 'ContentStudio',
      env: 'On-Premises',
      action: 'Compliance terminology check passed · Audit trail sealed',
      latency: '229ms',
    },
  ].filter((l) => envFilter === 'All' || l.env === envFilter);

  return (
    <section className="pt-24 pb-14 sm:pt-28 sm:pb-20 bg-white text-black">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-black/15">
          <div>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-2 text-xs font-medium text-black hover:text-zinc-700 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Clarity2Cloud
            </button>
            <h1 className="display mt-3 text-3xl sm:text-4xl font-semibold text-black">
              Clarity2Cloud Control Plane Dashboard
            </h1>
            <p className="mt-1 text-base text-black leading-relaxed">
              Live architectural overview across Ritvam governance, Sutra context, and MIRA routing.
            </p>
          </div>
          <RollingButton variant="primary" onClick={() => onNavigate('brief')}>
            Request Architecture Brief
          </RollingButton>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-3xl border border-black/15 bg-white p-6">
            <p className="text-xs font-mono text-black font-semibold">Ritvam · Chokepoint</p>
            <p className="display mt-2 text-2xl font-semibold text-black tnum">
              100% Enforced
            </p>
            <p className="mt-1 text-xs text-black">
              Every ingress and egress verified before execution
            </p>
          </div>
          <div className="rounded-3xl border border-black/15 bg-white p-6">
            <p className="text-xs font-mono text-black font-semibold">Sutra · Context</p>
            <p className="display mt-2 text-2xl font-semibold text-black tnum">
              12 Systems Indexed
            </p>
            <p className="mt-1 text-xs text-black">Permission-aware enterprise entity graph</p>
          </div>
          <div className="rounded-3xl border border-black/15 bg-white p-6">
            <p className="text-xs font-mono text-black font-semibold">
              MIRA · Sovereign Routing
            </p>
            <p className="display mt-2 text-2xl font-semibold text-black tnum">
              0 Bytes Egress
            </p>
            <p className="mt-1 text-xs text-black">India-hosted &amp; air-gapped node parity</p>
          </div>
        </div>

        <div className="mt-8 rounded-3xl border border-black bg-black text-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/20">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-white" />
              <h2 className="display text-lg font-semibold text-white">
                Immutable Governance Audit Stream
              </h2>
            </div>
            <div className="flex items-center gap-1.5">
              {(['All', 'Private VPC', 'On-Premises'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setEnvFilter(tab)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    envFilter === tab
                      ? 'bg-white text-black font-semibold'
                      : 'text-white hover:text-white bg-black border border-white/20'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 space-y-2.5">
            {auditLogs.map((log) => (
              <div
                key={log.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-2xl border border-white/20 bg-black px-4 py-3.5"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5 text-xs">
                    <span className="font-mono text-white font-medium">{log.id}</span>
                    <span className="text-white" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-medium text-white">{log.agent}</span>
                    <span className="text-white" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-white">{log.env}</span>
                  </div>
                  <p className="mt-1 text-sm text-white">{log.action}</p>
                </div>
                <span className="font-mono text-xs tnum text-white shrink-0">
                  {log.latency}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function DocsOrCasesPage({
  type,
  onNavigate,
}: {
  type: 'docs' | 'case-studies';
  onNavigate: (page: PageRoute) => void;
}) {
  return (
    <div className="bg-white text-black">
      <section className="pt-24 pb-16 sm:pt-28 sm:pb-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 text-sm text-black hover:text-zinc-700 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to platform overview
          </button>

          <h1 className="display mt-6 text-3xl sm:text-5xl font-semibold text-black">
            {type === 'docs' ? 'Documentation & Open-Source Agents' : 'Regulated Case Studies'}
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-black">
            {type === 'docs'
              ? 'Reference blueprints for deploying Ritvam, Sutra, MIRA, and our 5 open-source agents.'
              : 'How banking, insurance, and enterprise IT teams pass infosec review with Clarity2Cloud.'}
          </p>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {type === 'docs'
              ? OPEN_SOURCE_AGENTS.map((agent) => (
                  <div
                    key={agent.id}
                    className="rounded-3xl border border-black/15 bg-white p-6 flex flex-col justify-between hover:border-black/40 transition-colors"
                  >
                    <div>
                      <span className="font-mono text-xs text-black font-medium">
                        {agent.category}
                      </span>
                      <h2 className="display mt-2 text-xl font-semibold text-black">
                        {agent.name}
                      </h2>
                      <p className="mt-2 text-base leading-relaxed text-black">{agent.description}</p>
                    </div>
                    <p className="mt-5 pt-4 border-t border-black/15 text-xs text-black flex items-center gap-2">
                      <ShieldCheck className="w-3.5 h-3.5 text-black shrink-0" />
                      {agent.policyGuard}
                    </p>
                  </div>
                ))
              : [
                  {
                    sector: 'Private Banking · Private VPC',
                    title: 'Automated KYC & Onboarding Verification',
                    summary:
                      'Deployed VerifyAgent behind Ritvam entry/exit guardrails inside a zero-egress VPC, cutting compliance review cycles from 14 days to same-day.',
                  },
                  {
                    sector: 'Enterprise Manufacturing · On-Premises',
                    title: 'Air-Gapped SAP & Procurement Triage',
                    summary:
                      'Paired SmartRFP and InvoiceFlow with Sutra entity graphs on GPUMonk dedicated racks with zero external network egress.',
                  },
                  {
                    sector: 'Insurance Operations · Hybrid',
                    title: 'Sovereign Claims Routing via MIRA',
                    summary:
                      'Kept policyholder PII inside local policy nodes while routing open-weight inference across India-hosted capacity.',
                  },
                ].map((cs) => (
                  <div
                    key={cs.title}
                    className="rounded-3xl border border-black/15 bg-white p-6 hover:border-black/40 transition-colors"
                  >
                    <span className="font-mono text-xs text-black font-medium">
                      {cs.sector}
                    </span>
                    <h2 className="display mt-3 text-xl font-semibold text-black">
                      {cs.title}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-black">{cs.summary}</p>
                  </div>
                ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function LegalPage({
  type,
}: {
  type: 'privacy' | 'terms' | 'refund';
  onNavigate: (page: PageRoute) => void;
}) {
  const titles = {
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    refund: 'Refund Policy',
  };

  return (
    <div className="bg-white text-black pt-24 pb-20 sm:pt-32 sm:pb-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8">
        <h1 className="display text-3xl sm:text-4xl font-semibold text-black">
          {titles[type]}
        </h1>
        <p className="mt-4 text-base text-black leading-relaxed">
          Clarity2Cloud Technology Pvt Ltd operates with strict adherence to data protection, client confidentiality, and fair contracting standards. For specific legal inquiries, contact legal@clarity2cloud.com.
        </p>
      </div>
    </div>
  );
}

function PlanningCtaBanner({
  onNavigate,
  prefersReduced,
}: {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  prefersReduced: boolean;
}) {
  const bannerRef = React.useRef<HTMLDivElement>(null);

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
          className="relative z-10 p-8 sm:p-12 lg:p-14 text-left"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">
                Strategic Consulting
              </p>
              <AnimatedText
                as="h3"
                lines={[{ text: 'Planning an enterprise AI initiative?' }]}
                className="display mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.06] text-white [text-wrap:balance]"
              />
              <p className="mt-5 max-w-xl text-base sm:text-[17px] leading-relaxed text-zinc-300">
                Our consulting team helps organizations assess AI readiness, design compliant cloud and
                data architectures, and operationalize AI in production. (Need hardware sizing or GPU
                capacity? Explore infrastructure tools at GPUMonk.)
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

            <div className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-10">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-zinc-400 pb-3 border-b border-white/15">
                Initiative Scope
              </p>
              <ul className="divide-y divide-white/10">
                {[
                  { num: '01', label: 'Readiness & Architecture Assessment' },
                  { num: '02', label: 'Compliance & Data Sovereignty' },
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

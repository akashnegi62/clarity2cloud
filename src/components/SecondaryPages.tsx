import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Lock, ShieldCheck } from 'lucide-react';
import {
  BLOG_POSTS,
  BlogPost,
  CHANGELOG_ENTRIES,
  DEPLOYMENT_MODELS,
  OPEN_SOURCE_AGENTS,
  PageRoute,
} from '../data/verityData';
import { Reveal, RollingButton } from './MotionPrimitives';
import { BottomCta } from './FaqAndFooter';

interface SecondaryPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function DashboardPage({ onNavigate }: SecondaryPageProps) {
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
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-black/10">
          <div>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-2 text-xs font-medium text-zinc-500 hover:text-black cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to THQ.Digital
            </button>
            <h1 className="display mt-3 text-3xl sm:text-4xl font-semibold text-black">
              THQ Control Plane Dashboard
            </h1>
            <p className="mt-1 text-sm text-zinc-600">
              Live architectural overview across Ritvam governance, Sutra context, and MIRA routing.
            </p>
          </div>
          <RollingButton variant="primary" onClick={() => onNavigate('brief')}>
            Request Architecture Brief
          </RollingButton>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-3xl border border-black/10 bg-zinc-50 p-6">
            <p className="text-xs font-mono text-black font-semibold">Ritvam · Chokepoint</p>
            <p className="display mt-2 text-2xl font-semibold text-black tnum">
              100% Enforced
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              Every ingress and egress verified before execution
            </p>
          </div>
          <div className="rounded-3xl border border-black/10 bg-zinc-50 p-6">
            <p className="text-xs font-mono text-black font-semibold">Sutra · Context</p>
            <p className="display mt-2 text-2xl font-semibold text-black tnum">
              12 Systems Indexed
            </p>
            <p className="mt-1 text-xs text-zinc-500">Permission-aware enterprise entity graph</p>
          </div>
          <div className="rounded-3xl border border-black/10 bg-zinc-50 p-6">
            <p className="text-xs font-mono text-black font-semibold">
              MIRA · Sovereign Routing
            </p>
            <p className="display mt-2 text-2xl font-semibold text-black tnum">
              0 Bytes Egress
            </p>
            <p className="mt-1 text-xs text-zinc-500">India-hosted & air-gapped node parity</p>
          </div>
        </div>

        <div className="mt-8 rounded-3xl border border-black bg-black text-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/15">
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
                      : 'text-zinc-400 hover:text-white bg-zinc-950 border border-white/15'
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
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-2xl border border-white/15 bg-zinc-950 px-4 py-3.5"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5 text-xs">
                    <span className="font-mono text-white font-medium">{log.id}</span>
                    <span className="text-zinc-600" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-medium text-zinc-200">{log.agent}</span>
                    <span className="text-zinc-600" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-zinc-400">{log.env}</span>
                  </div>
                  <p className="mt-1 text-sm text-zinc-300">{log.action}</p>
                </div>
                <span className="font-mono text-xs tnum text-zinc-400 shrink-0">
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

export function BriefRequestPage({ onNavigate }: SecondaryPageProps) {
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
          <p className="eyebrow text-zinc-500">Architecture Brief</p>
          <h1 className="display mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold text-black [text-wrap:balance]">
            Request a tailored architecture brief.
          </h1>
          <p className="mt-4 text-base text-zinc-600">
            Governance, context, and sovereign inference mapped to your environment — or email{' '}
            <a href="mailto:support@thq.digital" className="text-black font-semibold underline hover:text-zinc-700">
              support@thq.digital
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
            <p className="mt-2 text-sm text-zinc-300 max-w-md mx-auto">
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
                  className="block text-xs font-medium text-zinc-700 mb-2"
                >
                  Full name
                </label>
                <input
                  id="brief-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Rohan Mehta"
                  className="w-full rounded-xl border border-black/15 bg-zinc-50 px-3.5 py-2.5 text-sm text-black placeholder:text-zinc-400 focus:outline-none focus:border-black"
                />
              </div>
              <div>
                <label
                  htmlFor="brief-email"
                  className="block text-xs font-medium text-zinc-700 mb-2"
                >
                  Work email
                </label>
                <input
                  id="brief-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="rohan@enterprise-bank.in"
                  className="w-full rounded-xl border border-black/15 bg-zinc-50 px-3.5 py-2.5 text-sm text-black placeholder:text-zinc-400 focus:outline-none focus:border-black"
                />
              </div>
            </div>

            <div>
              <span className="block text-xs font-medium text-zinc-700 mb-2">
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
                        : 'border-black/15 bg-zinc-50 text-zinc-700 hover:text-black hover:border-black/40'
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
                className="block text-xs font-medium text-zinc-700 mb-2"
              >
                Environment & compliance scope
              </label>
              <textarea
                id="brief-notes"
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Regulatory frameworks, systems to index via Sutra, or GPUMonk hardware needs..."
                className="w-full rounded-xl border border-black/15 bg-zinc-50 px-3.5 py-2.5 text-sm text-black placeholder:text-zinc-400 focus:outline-none focus:border-black"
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

export function BlogPage({ onNavigate }: SecondaryPageProps) {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  if (selectedPost) {
    return (
      <div className="pt-24 sm:pt-28 bg-white text-black">
        <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8 pb-16">
          <button
            type="button"
            onClick={() => setSelectedPost(null)}
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-500 hover:text-black transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to all articles
          </button>
          <div className="mt-8 flex items-center gap-2.5 text-xs text-zinc-500">
            <span>{selectedPost.date}</span>
            <span aria-hidden="true">·</span>
            <span>{selectedPost.readTime}</span>
          </div>
          <h1 className="display mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08] text-black [text-wrap:balance]">
            {selectedPost.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-zinc-600">{selectedPost.excerpt}</p>
          <div className="mt-10 pt-8 border-t border-black/10 space-y-6 text-base leading-relaxed text-zinc-700">
            {selectedPost.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </div>
        <BottomCta onNavigate={onNavigate} />
      </div>
    );
  }

  return (
    <div className="bg-white text-black">
      <section className="pt-24 pb-16 sm:pt-28 sm:pb-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <Reveal>
            <p className="eyebrow text-zinc-500">Blog</p>
            <h1 className="display mt-3 text-4xl sm:text-5xl font-semibold text-black [text-wrap:balance]">
              THQ.Digital Engineering & Governance Notes
            </h1>
            <p className="mt-4 text-base sm:text-lg text-zinc-600 max-w-2xl">
              Architecture notes on Ritvam, Sutra, MIRA, and sovereign AI infrastructure.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {BLOG_POSTS.map((post, idx) => (
              <Reveal key={post.slug} delay={idx * 0.06} className="flex">
                <article
                  onClick={() => setSelectedPost(post)}
                  className="group w-full rounded-3xl border border-black/10 bg-white p-6 sm:p-7 flex flex-col justify-between hover:border-black/45 transition-colors cursor-pointer"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-zinc-500">
                      <span>{post.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h2 className="display mt-4 text-xl font-semibold text-black group-hover:text-zinc-600 transition-colors [text-wrap:balance]">
                      {post.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-600">{post.excerpt}</p>
                  </div>
                  <div className="mt-7 pt-5 border-t border-black/10 inline-flex items-center gap-2 text-sm font-medium text-black">
                    <span>Read more</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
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

export function ChangelogPage({ onNavigate }: SecondaryPageProps) {
  return (
    <div className="bg-white text-black">
      <section className="pt-24 pb-16 sm:pt-28 sm:pb-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <p className="eyebrow text-zinc-500">Changelog</p>
            <h1 className="display mt-3 text-4xl sm:text-5xl font-semibold text-black [text-wrap:balance]">
              Control plane releases
            </h1>
            <p className="mt-4 text-base sm:text-lg text-zinc-600">
              Updates across Ritvam, Sutra, MIRA, and our open-source agent suite.
            </p>
          </Reveal>

          <div className="mt-14 space-y-12 border-t border-black/10 pt-12">
            {CHANGELOG_ENTRIES.map((entry, idx) => (
              <Reveal key={entry.id} delay={idx * 0.06}>
                <article className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-12 border-b border-black/10 last:border-b-0">
                  <div className="md:col-span-4">
                    <p className="font-mono text-xs text-black font-semibold">{entry.release}</p>
                    <p className="mt-1.5 text-sm font-medium text-zinc-500">{entry.date}</p>
                    <h2 className="display mt-2 text-xl font-semibold text-black">
                      {entry.title}
                    </h2>
                  </div>
                  <div className="md:col-span-8">
                    <h3 className="display text-lg font-semibold text-black">
                      {entry.headline}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base leading-relaxed text-zinc-600">
                      {entry.summary}
                    </p>
                    <ul className="mt-5 space-y-2.5">
                      {entry.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-sm text-zinc-700">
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
            className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-black cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to platform overview
          </button>

          <h1 className="display mt-6 text-3xl sm:text-5xl font-semibold text-black">
            {type === 'docs' ? 'Documentation & Open-Source Agents' : 'Regulated Case Studies'}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-zinc-600">
            {type === 'docs'
              ? 'Reference blueprints for deploying Ritvam, Sutra, MIRA, and our 5 open-source agents.'
              : 'How banking, insurance, and enterprise IT teams pass infosec review with THQ.Digital.'}
          </p>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {type === 'docs'
              ? OPEN_SOURCE_AGENTS.map((agent) => (
                  <div
                    key={agent.id}
                    className="rounded-3xl border border-black/10 bg-white p-6 flex flex-col justify-between hover:border-black/35 transition-colors"
                  >
                    <div>
                      <span className="font-mono text-xs text-zinc-500 font-medium">
                        {agent.category}
                      </span>
                      <h2 className="display mt-2 text-xl font-semibold text-black">
                        {agent.name}
                      </h2>
                      <p className="mt-2 text-sm text-zinc-600">{agent.description}</p>
                    </div>
                    <p className="mt-5 pt-4 border-t border-black/10 text-xs text-zinc-700 flex items-center gap-2">
                      <Lock className="w-3.5 h-3.5 text-black shrink-0" />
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
                    className="rounded-3xl border border-black/10 bg-white p-6 hover:border-black/35 transition-colors"
                  >
                    <span className="font-mono text-xs text-zinc-500 font-medium">
                      {cs.sector}
                    </span>
                    <h2 className="display mt-3 text-xl font-semibold text-black">
                      {cs.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-600">{cs.summary}</p>
                  </div>
                ))}
          </div>
        </div>
      </section>
      <BottomCta onNavigate={onNavigate} />
    </div>
  );
}

export function LegalPage({
  type,
  onNavigate,
}: {
  type: 'privacy' | 'terms' | 'refund';
  onNavigate: (page: PageRoute) => void;
}) {
  const title =
    type === 'privacy'
      ? 'Privacy Policy'
      : type === 'terms'
        ? 'Terms of Service'
        : 'Refund Policy';

  return (
    <section className="pt-24 pb-16 sm:pt-28 sm:pb-24 bg-white text-black">
      <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-black cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to home
        </button>
        <h1 className="display mt-6 text-3xl sm:text-4xl font-semibold text-black">{title}</h1>
        <p className="mt-2 text-xs text-zinc-500">
          Clarity2Cloud Technology Pvt. Ltd. · Effective October 2026
        </p>
        <div className="mt-8 space-y-5 text-sm sm:text-base leading-relaxed text-zinc-700">
          {type === 'privacy' && (
            <>
              <p>
                THQ.Digital operates with zero external data leakage in Private VPC and On-Premises
                deployments. All audit logs, Sutra entity indexes, and MIRA routing metadata remain
                within your designated jurisdiction.
              </p>
              <p>
                For data governance inquiries, contact{' '}
                <a
                  href="mailto:support@thq.digital"
                  className="text-black font-semibold underline hover:text-zinc-700"
                >
                  support@thq.digital
                </a>
                .
              </p>
            </>
          )}
          {type === 'terms' && (
            <>
              <p>
                Enterprise subscriptions for Ritvam, Sutra, and MIRA are governed by your executed
                Master Services Agreement and Service Level Agreement with Clarity2Cloud Technology
                Pvt. Ltd.
              </p>
              <p>
                Open-source agents published on GitHub are licensed under open-source terms while
                production control-plane deployments require an active Ritvam subscription.
              </p>
            </>
          )}
          {type === 'refund' && (
            <>
              <p>
                Annual infrastructure subscriptions and custom SLA-backed on-premises appliance
                orders are governed by commercial milestone acceptance terms outlined in your
                procurement order.
              </p>
              <p>
                For billing or procurement questions, reach our team directly at{' '}
                <a
                  href="mailto:support@thq.digital"
                  className="text-black font-semibold underline hover:text-zinc-700"
                >
                  support@thq.digital
                </a>
                .
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { PageRoute } from '../data/verityData';
import { PartnerGlyph } from '../components/PartnerGlyphs';
import {
  AnimatedText,
  InteractiveCard,
  Reveal,
  RollingButton,
  VERITY_EASE,
} from '../components/MotionPrimitives';
import { BottomCta } from '../components/FaqAndFooter';

interface CaseStudiesPageProps {
  onNavigate?: (page: PageRoute, sectionId?: string) => void;
}

type LayerFilter =
  | 'All'
  | 'Sovereign Intelligence'
  | 'Elastic Infrastructure'
  | 'Defensive AI'
  | 'AI-First DevOps';

interface CaseStudyMetric {
  value: string;
  label: string;
}

interface CaseStudyItem {
  id: string;
  num: string;
  industry: string;
  deployment: string;
  layer: Exclude<LayerFilter, 'All'>;
  layerRoute: PageRoute;
  title: string;
  summary: string;
  challenge: string;
  architecture: string;
  highlights: string[];
  metrics: CaseStudyMetric[];
  partners: { id: string; name: string }[];
}

const LAYER_FILTERS: LayerFilter[] = [
  'All',
  'Sovereign Intelligence',
  'Elastic Infrastructure',
  'Defensive AI',
  'AI-First DevOps',
];

const HERO_SPECS = [
  { num: '01', label: 'Zero-Egress Private VPC & On-Premises' },
  { num: '02', label: 'All Four Architectural Layers Validated' },
  { num: '03', label: 'Production Audit & Compliance Sign-Off' },
];

const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'zero-egress-kyc',
    num: '01',
    industry: 'Private Banking',
    deployment: 'Private VPC',
    layer: 'Sovereign Intelligence',
    layerRoute: 'services/sovereign-intelligence',
    title: 'Zero-Egress KYC & Credit Dossier Automation',
    summary:
      'Deployed governed multi-model KYC verification and RAG over sensitive borrower records with full policy enforcement and audit trails.',
    challenge:
      'Manual onboarding reviews took up to 14 days per corporate account while strict banking residency rules blocked public LLM APIs from touching borrower PII.',
    architecture:
      'Paired Gemini and open-weight models behind an isolated VPC boundary with Databricks Unity Catalog lineage, grounded RAG citations, and mandatory human-in-the-loop escalation.',
    highlights: [
      'Enforced prompt, tool, and PII redaction policies at an unbypassable entry/exit chokepoint',
      'Indexed 4.2M policy and registry documents with row-level tenant isolation and source citations',
      'Generated immutable audit entries for every decision node to satisfy internal infosec review',
    ],
    metrics: [
      { value: '14d → 4h', label: 'Compliance cycle' },
      { value: '0 bytes', label: 'External PII egress' },
      { value: '100%', label: 'Audited workflows' },
    ],
    partners: [
      { id: 'gemini', name: 'Gemini' },
      { id: 'huggingface', name: 'Hugging Face' },
      { id: 'databricks', name: 'Databricks' },
    ],
  },
  {
    id: 'hybrid-sap-copilot',
    num: '02',
    industry: 'Enterprise Manufacturing',
    deployment: 'On-Premises + Cloud',
    layer: 'Elastic Infrastructure',
    layerRoute: 'services/elastic-infrastructure',
    title: 'Hybrid Air-Gapped SAP & Procurement Engine',
    summary:
      'Combined dedicated on-prem GPU clusters for plant-floor inference with burst cloud orchestration for global supplier RFPs without vendor lock-in.',
    challenge:
      'Rising token spend across commercial APIs and strict shop-floor IP controls prevented scaling automated BOM matching and supplier compliance across 14 factories.',
    architecture:
      'Deployed NVIDIA-accelerated Dell infrastructure inside plant data centers bridged to AWS burst capacity and unified OpenObserve GPU/node telemetry.',
    highlights: [
      'Kept proprietary engineering specs and ERP inventory locally within dedicated GPU racks',
      'Automatically burst peak RFP analysis workloads to isolated cloud capacity on demand',
      'Eliminated cross-border inference fees while unifying cluster utilization metrics',
    ],
    metrics: [
      { value: '42%', label: 'Lower compute cost' },
      { value: '< 180ms', label: 'Inference latency' },
      { value: '99.98%', label: 'Cluster uptime' },
    ],
    partners: [
      { id: 'nvidia', name: 'NVIDIA' },
      { id: 'dell', name: 'Dell' },
      { id: 'aws', name: 'AWS' },
      { id: 'openobserve', name: 'OpenObserve' },
    ],
  },
  {
    id: 'zero-trust-claims-resilience',
    num: '03',
    industry: 'Insurance Operations',
    deployment: 'Hybrid Cloud',
    layer: 'Defensive AI',
    layerRoute: 'services/defensive-ai',
    title: 'Zero-Trust Claims AI & Immutable Data Protection',
    summary:
      'Hardened live claims adjudication models and training lakes under identity-scoped Zero Trust access, runtime CNAPP, and immutable recovery.',
    challenge:
      'Expansion of customer-facing AI claims portals exposed unmonitored APIs, fragmented identity permissions, and ransomware risk across fine-tuning datasets.',
    architecture:
      'Applied Tailscale and Okta least-privilege access around AI endpoints, continuous Wiz runtime protection, Cloudflare edge WAF filtering, and Rubrik immutable backups.',
    highlights: [
      'Replaced flat VPC perimeter rules with identity-verified mesh access for every model endpoint',
      'Blocked prompt abuse and automated bot scraping at the edge before reaching inference GPUs',
      'Established air-gapped immutable snapshots covering model weights and vector stores',
    ],
    metrics: [
      { value: '0', label: 'Exposed model APIs' },
      { value: '< 15m', label: 'Recovery point (RPO)' },
      { value: '100%', label: 'Runtime coverage' },
    ],
    partners: [
      { id: 'tailscale', name: 'Tailscale' },
      { id: 'okta', name: 'Okta' },
      { id: 'wiz', name: 'Wiz' },
      { id: 'rubrik', name: 'Rubrik' },
      { id: 'cloudflare', name: 'Cloudflare' },
    ],
  },
  {
    id: 'fintech-aiops-lifecycle',
    num: '04',
    industry: 'Enterprise FinTech',
    deployment: 'Multi-Cloud',
    layer: 'AI-First DevOps',
    layerRoute: 'services/ai-first-devops',
    title: 'Governed LLM CI/CD & Business Journey AIOps',
    summary:
      'Automated model release pipelines, API governance, and live transaction-journey observability with autonomous incident remediation.',
    challenge:
      'Ad-hoc prompt deployments and blind spots between token latency and payment settlement failures caused silent accuracy regressions during peak volume.',
    architecture:
      'Standardized contracts via Postman, unified model and code releases on Perforce, tied telemetry to payment journeys in VuNet and Elastic, and enabled AutonomOps triage.',
    highlights: [
      'Enforced automated evaluation gates and schema contracts prior to every production rollout',
      'Correlated model drift and latency spikes directly against real-time customer checkout funnels',
      'Automated root-cause triage and rollback runbooks across multi-cloud inference clusters',
    ],
    metrics: [
      { value: '68%', label: 'Faster incident MTTR' },
      { value: '4x', label: 'Release velocity' },
      { value: '99.99%', label: 'Gateway SLA' },
    ],
    partners: [
      { id: 'postman', name: 'Postman' },
      { id: 'perforce', name: 'Perforce' },
      { id: 'vunet', name: 'VuNet' },
      { id: 'elastic', name: 'Elastic' },
      { id: 'autonomops', name: 'AutonomOps' },
    ],
  },
];

export default function CaseStudiesPage({ onNavigate }: CaseStudiesPageProps) {
  const prefersReduced = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<LayerFilter>('All');
  const [selectedStudy, setSelectedStudy] = useState<CaseStudyItem | null>(null);

  useEffect(() => {
    document.title = selectedStudy
      ? `${selectedStudy.title} | Case Studies · Clarity2Cloud`
      : 'Case Studies | Clarity2Cloud Technology';
  }, [selectedStudy]);

  const filteredStudies =
    activeFilter === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((cs) => cs.layer === activeFilter);

  const handleOpenStudy = (study: CaseStudyItem) => {
    setSelectedStudy(study);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (selectedStudy) {
    return (
      <div className="bg-white text-black">
        {/* Detail Header */}
        <section className="pt-28 pb-16 sm:pt-36 sm:pb-24 bg-white text-black">
          <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => setSelectedStudy(null)}
              className="inline-flex items-center gap-2 text-sm font-medium text-zinc-700 hover:text-black transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to all case studies
            </button>

            <div className="mt-8 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-zinc-600">
              <span className="tnum">{selectedStudy.num}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedStudy.industry}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedStudy.deployment}</span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onNavigate?.(selectedStudy.layerRoute)}
                className="text-black underline decoration-black/25 underline-offset-4 hover:decoration-black cursor-pointer"
              >
                {selectedStudy.layer}
              </button>
            </div>

            <h1 className="display mt-4 text-3xl sm:text-5xl font-semibold leading-[1.06] text-black [text-wrap:balance]">
              {selectedStudy.title}
            </h1>
            <p className="mt-5 text-lg sm:text-xl leading-relaxed text-zinc-700">
              {selectedStudy.summary}
            </p>

            {/* Verified Metrics Band */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 py-7 border-y border-black/15">
              {selectedStudy.metrics.map((metric) => (
                <div key={metric.label}>
                  <p className="display text-3xl sm:text-4xl font-semibold text-black tnum">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-sm text-zinc-600">{metric.label}</p>
                </div>
              ))}
            </div>

            {/* Challenge & Architecture */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
              <div>
                <p className="eyebrow text-zinc-500">01 · Operational Challenge</p>
                <p className="mt-3 text-base leading-relaxed text-zinc-800">
                  {selectedStudy.challenge}
                </p>
              </div>
              <div>
                <p className="eyebrow text-zinc-500">02 · Deployed Architecture</p>
                <p className="mt-3 text-base leading-relaxed text-zinc-800">
                  {selectedStudy.architecture}
                </p>
              </div>
            </div>

            {/* Key Execution Highlights */}
            <div className="mt-12 rounded-3xl border border-black/12 bg-zinc-50 p-7 sm:p-9">
              <p className="eyebrow text-black">03 · Production Outcomes &amp; Controls</p>
              <ul className="mt-5 space-y-3.5">
                {selectedStudy.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base text-zinc-800">
                    <Check className="w-4 h-4 text-black shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Integrated Partner Stack */}
              <div className="mt-8 pt-6 border-t border-black/10">
                <p className="font-mono text-xs text-zinc-500">Ecosystem Stack</p>
                <div className="mt-4 flex flex-wrap items-center gap-5">
                  {selectedStudy.partners.map((partner) => (
                    <div key={partner.id} className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-black/10 bg-white">
                        <PartnerGlyph id={partner.id} className="w-5 h-5" />
                      </div>
                      <span className="text-sm font-medium text-black">{partner.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-black/10">
              <button
                type="button"
                onClick={() => onNavigate?.(selectedStudy.layerRoute)}
                className="text-sm font-medium text-black hover:text-zinc-600 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Explore {selectedStudy.layer}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <RollingButton
                variant="primary"
                onClick={() => onNavigate?.('brief')}
                icon={<ArrowRight className="w-4 h-4" />}
              >
                Architect a Similar Deployment
              </RollingButton>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="bg-white text-black">
      {/* Section 1: Architectural Hero */}
      <section className="relative overflow-hidden bg-black text-white min-h-[82vh] flex flex-col justify-between pt-32 pb-12 sm:pt-40 sm:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden bg-zinc-950"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_40%,rgba(255,255,255,0.08),transparent_60%)]" />
          <img
            src="/src/assets/images/case_studies_hero_1797489523093.jpg"
            alt="Fluted smoked glass gallery fins and brushed metal architectural partitions on honed dark stone"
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
              Case Studies · Production Proof
            </motion.p>

            <AnimatedText
              as="h1"
              immediate
              delay={0.05}
              lines={[
                { text: 'Enterprise AI Proven in' },
                { text: 'Regulated Production' },
              ]}
              className="display text-[clamp(2.35rem,5.2vw,4.35rem)] font-semibold leading-[1.03] text-white [text-wrap:balance]"
            />

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: VERITY_EASE }}
              className="mt-6 max-w-2xl text-lg sm:text-[21px] font-medium leading-snug text-zinc-100 [text-wrap:balance]"
            >
              How regulated banks, insurers, manufacturers, and fintechs move AI into production.
            </motion.p>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: VERITY_EASE }}
              className="mt-3.5 max-w-xl text-base sm:text-[17px] leading-relaxed text-zinc-300"
            >
              Real-world deployments spanning sovereign models, hybrid GPU clusters, Zero Trust
              defense, and automated AIOps across our partner ecosystem.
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
                Book a Consultation
              </RollingButton>
            </motion.div>
          </div>
        </div>

        {/* Bottom Architectural Anchor Strip */}
        <div className="relative z-10 mx-auto max-w-[1200px] w-full px-5 sm:px-6 lg:px-8 pt-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 pt-6 border-t border-white/15 text-left">
            {HERO_SPECS.map((spec) => (
              <div key={spec.num} className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-zinc-400 tnum">{spec.num}</span>
                <span className="text-sm font-medium text-zinc-200">{spec.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Filterable Case Studies Showcase */}
      <section className="py-20 sm:py-28 bg-white text-black border-t border-black/10">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-7 pb-10 border-b border-black/10 text-left">
              <div>
                <p className="eyebrow text-black">Client Deployments</p>
                <h2 className="display mt-2.5 text-3xl sm:text-4xl font-semibold leading-[1.08] text-black [text-wrap:balance]">
                  Architecture, Stack &amp; Measurable Impact
                </h2>
              </div>

              {/* Interactive Layer Filter Bar */}
              <div
                role="tablist"
                aria-label="Filter case studies by architectural layer"
                className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-3xl sm:rounded-full bg-zinc-100 border border-black/10 self-start max-w-full"
              >
                {LAYER_FILTERS.map((filter) => {
                  const active = activeFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveFilter(filter)}
                      className={`px-4 py-2 rounded-full text-xs sm:text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-black text-white shadow-xs'
                          : 'text-zinc-700 hover:text-black hover:bg-black/5'
                      }`}
                    >
                      {filter}
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Case Studies Cards Grid */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {filteredStudies.map((study, idx) => (
              <Reveal key={study.id} delay={idx * 0.05} className="flex">
                <InteractiveCard
                  onClick={() => handleOpenStudy(study)}
                  className="w-full rounded-3xl border border-black/15 bg-white p-7 sm:p-9 hover:border-black/40 transition-colors flex flex-col justify-between text-left cursor-pointer"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-zinc-600">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-black tnum">{study.num}</span>
                        <span aria-hidden="true">·</span>
                        <span>{study.industry}</span>
                        <span aria-hidden="true">·</span>
                        <span>{study.deployment}</span>
                      </div>
                      <span className="text-zinc-700 font-medium">{study.layer}</span>
                    </div>

                    <h3 className="display mt-4 text-2xl sm:text-[1.7rem] font-semibold leading-snug text-black [text-wrap:balance]">
                      {study.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-zinc-700">
                      {study.summary}
                    </p>

                    {/* Quantified Outcomes Strip */}
                    <div className="mt-7 grid grid-cols-3 gap-4 py-5 border-y border-black/10">
                      {study.metrics.map((metric) => (
                        <div key={metric.label}>
                          <p className="display text-xl sm:text-2xl font-semibold text-black tnum">
                            {metric.value}
                          </p>
                          <p className="mt-0.5 text-xs text-zinc-600">{metric.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Partner Stack + Action */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      {study.partners.map((partner) => (
                        <div
                          key={partner.id}
                          title={partner.name}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-black/10 bg-zinc-50"
                        >
                          <PartnerGlyph id={partner.id} className="w-4 h-4" />
                        </div>
                      ))}
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-black group-hover:underline">
                      <span>Read case study</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </InteractiveCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <BottomCta onNavigate={onNavigate ?? (() => {})} />
    </div>
  );
}

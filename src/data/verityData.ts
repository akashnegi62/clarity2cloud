export type PageRoute =
  | 'home'
  | 'services'
  | 'services/sovereign-intelligence'
  | 'services/elastic-infrastructure'
  | 'services/defensive-ai'
  | 'services/ai-first-devops'
  | 'partners'
  | 'ritvam'
  | 'sutra'
  | 'dashboard'
  | 'brief'
  | 'book-consultation'
  | 'thank-you'
  | 'blog'
  | 'insight'
  | 'insights'
  | 'about'
  | 'changelog'
  | 'docs'
  | 'case-studies'
  | 'privacy'
  | 'privacy-policy'
  | 'terms'
  | 'cookie-policy'
  | 'refund';

export interface DeploymentModel {
  id: string;
  name: string;
  summary: string;
  isolation: string;
  jurisdiction: string;
}

export interface GapItem {
  id: string;
  title: string;
  description: string;
  impact: string;
}

export interface ControlPillar {
  id: 'ritvam' | 'sutra' | 'mira';
  tag: string;
  name: string;
  role: string;
  headline: string;
  description: string;
  cta: string;
  highlights: string[];
}

export interface FlowStage {
  id: string;
  stage: string;
  title: string;
  subtitle: string;
  items: string[];
  traceOutput: string;
}

export interface OpenSourceAgent {
  id: string;
  name: string;
  category: string;
  description: string;
  policyGuard: string;
  repoUrl: string;
}

export interface PricingModule {
  id: string;
  name: string;
  tierLabel: string;
  description: string;
  billingModel: string;
  cta: string;
  highlights: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  paragraphs: string[];
}

export interface ChangelogEntry {
  id: string;
  release: string;
  title: string;
  date: string;
  headline: string;
  summary: string;
  bullets: string[];
}

export const DEPLOYMENT_MODELS: DeploymentModel[] = [
  {
    id: 'saas',
    name: 'SaaS',
    summary: 'Fully managed, fastest to value.',
    isolation: 'Dedicated tenant control plane',
    jurisdiction: 'Managed India cloud',
  },
  {
    id: 'vpc',
    name: 'Private VPC',
    summary: 'Isolated in your own cloud account.',
    isolation: 'Zero-egress private subnet',
    jurisdiction: 'Customer cloud account',
  },
  {
    id: 'on-prem',
    name: 'On-Premises',
    summary: 'Air-gapped, fully sovereign.',
    isolation: 'Physical data-center appliance',
    jurisdiction: '100% inside your facility',
  },
  {
    id: 'hybrid',
    name: 'Hybrid',
    summary: 'Split the control plane across environments.',
    isolation: 'Local policy + sovereign inference',
    jurisdiction: 'Multi-zone topology',
  },
];

export const THE_GAPS: GapItem[] = [
  {
    id: 'governance-gap',
    title: 'The governance gap',
    description:
      'Controls live in prompts an agent can ignore — not in architecture it cannot bypass.',
    impact: 'Prompt rules fail under adversarial or edge-case tool calls.',
  },
  {
    id: 'context-gap',
    title: 'The context gap',
    description:
      "Agents don't know your data, policies, or history — so their answers can't be trusted.",
    impact: 'Disconnected retrieval leads to hallucinated policy decisions.',
  },
  {
    id: 'sovereignty-gap',
    title: 'The sovereignty gap',
    description:
      "Inference runs on someone else's cloud, in someone else's jurisdiction.",
    impact: 'Regulated workloads stall in infosec and compliance review.',
  },
];

export const CONTROL_PILLARS: ControlPillar[] = [
  {
    id: 'ritvam',
    tag: 'Anchor · Required',
    name: 'Ritvam',
    role: 'Governance',
    headline: 'The mandatory control plane.',
    description:
      'Policy enforcement, audit trails, and risk controls — architectural, at a chokepoint no agent can bypass.',
    cta: 'Explore Ritvam',
    highlights: [
      'Entry & exit guardrails on every prompt and tool invocation',
      'Immutable, tamper-evident audit trails for compliance sign-off',
      'Architectural identity & role-based execution enforcement',
    ],
  },
  {
    id: 'sutra',
    tag: 'Attach module',
    name: 'Sutra',
    role: 'Intelligence',
    headline: 'The context & memory layer.',
    description:
      'Retrieval, entity graphs, and live signals that make agents and governance aware of your enterprise data.',
    cta: 'Explore Sutra',
    highlights: [
      'Permission-aware enterprise retrieval across CRM, ERP, and docs',
      'Persistent entity graphs linking policies, accounts, and history',
      'Real-time operational signals fed into governance rules',
    ],
  },
  {
    id: 'mira',
    tag: 'Attach module · Early Access',
    name: 'MIRA',
    role: 'Inference',
    headline: 'The sovereign routing layer.',
    description:
      'Smart routing across open-weight and frontier models on India-hosted capacity. Own the routing, not the hardware.',
    cta: 'Explore MIRA',
    highlights: [
      'Policy-aware routing across open-weight and frontier models',
      'Sovereign India-hosted capacity with predictable latency',
      'Zero model-lock-in — switch weights without rewriting workflows',
    ],
  },
];

export const FLOW_STAGES: FlowStage[] = [
  {
    id: 'query',
    stage: '01 · Ingress',
    title: 'User Query',
    subtitle: 'A request enters',
    items: ['Authenticated principal token', 'Source system & workspace metadata', 'Requested tool scope'],
    traceOutput: 'Request #REQ-89412 received from Core Banking Operations · Principal verified.',
  },
  {
    id: 'entry-gov',
    stage: '02 · Ritvam · Entry governance',
    title: 'Ritvam · Entry governance',
    subtitle: 'Architectural chokepoint',
    items: ['Input validation & policy', 'Identity & access', 'Injection guardrails'],
    traceOutput: 'PII scrub passed · RBAC policy allow: credit-ops-analyst · Injection score 0.00.',
  },
  {
    id: 'execution',
    stage: '03 · Execution core',
    title: 'Agents & Workforce',
    subtitle: 'Governed execution',
    items: [
      'Sutra · Context — Enterprise memory & signals',
      'MIRA · Inference & routing — Right model, sovereign capacity',
      'Deterministic tool-call sandboxing',
    ],
    traceOutput: 'Sutra matched 4 policy docs · MIRA routed to sovereign Llama-3.3-70B-IN (142ms).',
  },
  {
    id: 'exit-gov',
    stage: '04 · Ritvam · Exit governance',
    title: 'Ritvam · Exit governance',
    subtitle: 'Pre-return verification',
    items: ['Output guardrails', 'Immutable audit trail', 'Observability'],
    traceOutput: 'Compliance rules verified · SHA-256 audit entry #AUD-44901 written to ledger.',
  },
  {
    id: 'response',
    stage: '05 · Egress',
    title: 'Final Response',
    subtitle: 'Returned — fully logged',
    items: ['Policy-compliant structured response', 'Full execution trace attached', 'Zero unlogged side effects'],
    traceOutput: 'Response delivered in 418ms · Zero data left sovereign boundary.',
  },
];

export const OPEN_SOURCE_AGENTS: OpenSourceAgent[] = [
  {
    id: 'smart-rfp',
    name: 'SmartRFP',
    category: 'Procurement & Bid Ops',
    description:
      'Parses complex enterprise RFPs, pulls approved capability answers from Sutra, and drafts compliance matrices.',
    policyGuard: 'Blocks unapproved pricing commitments and flags missing legal clauses.',
    repoUrl: 'SmartRFP · Open Source',
  },
  {
    id: 'pitch-craft',
    name: 'PitchCraft',
    category: 'Revenue Enablement',
    description:
      'Assembles tailored customer briefs and executive decks grounded in verified CRM history and case data.',
    policyGuard: 'Enforces NDA boundaries and prevents cross-tenant reference leakage.',
    repoUrl: 'PitchCraft · Open Source',
  },
  {
    id: 'content-studio',
    name: 'ContentStudio',
    category: 'Enterprise Comms',
    description:
      'Generates technical documentation, release memos, and regulated product updates matching brand guidelines.',
    policyGuard: 'Runs regulatory terminology checks via Ritvam exit guardrails.',
    repoUrl: 'ContentStudio · Open Source',
  },
  {
    id: 'invoice-flow',
    name: 'InvoiceFlow',
    category: 'Finance Operations',
    description:
      'Extracts PO line items, reconciles vendor mismatches against ERP records, and queues approved payouts.',
    policyGuard: 'Requires human sign-off above configured treasury thresholds.',
    repoUrl: 'InvoiceFlow · Open Source',
  },
  {
    id: 'verify-agent',
    name: 'VerifyAgent',
    category: 'Risk & KYC Triage',
    description:
      'Cross-checks onboarding dossiers, regulatory registries, and internal checklists for audit readiness.',
    policyGuard: 'Produces an immutable verification trail for every decision node.',
    repoUrl: 'VerifyAgent · Open Source',
  },
];

export const PRICING_MODULES: PricingModule[] = [
  {
    id: 'ritvam-pricing',
    name: 'Ritvam',
    tierLabel: 'Anchor',
    description:
      'Annual subscription, tiered by governance scope. Required for every deployment.',
    billingModel: 'Tiered by governance scope & policy nodes',
    cta: 'Talk to us about pricing',
    highlights: [
      'Mandatory entry & exit governance chokepoint',
      'Immutable audit logs & compliance exports',
      'Role-based policy & identity enforcement',
      'SaaS, Private VPC, On-Premises, or Hybrid support',
    ],
  },
  {
    id: 'sutra-pricing',
    name: 'Sutra',
    tierLabel: 'Attach module',
    description: 'Subscription with usage bands, layered on top of Ritvam.',
    billingModel: 'Usage bands · Indexed connectors & entity graph volume',
    cta: 'Talk to us about pricing',
    highlights: [
      'Enterprise retrieval & entity knowledge graphs',
      'Permission-aware indexing across 12+ enterprise systems',
      'Live operational signals for agents & policies',
      'Zero cross-tenant memory contamination',
    ],
  },
  {
    id: 'mira-pricing',
    name: 'MIRA',
    tierLabel: 'Attach module · Early access',
    description: 'Consumption-based with committed-use discounts. Join the waitlist.',
    billingModel: 'Consumption-based · India-hosted sovereign capacity',
    cta: 'Join the waitlist',
    highlights: [
      'Smart routing across open-weight & frontier models',
      'India-hosted sovereign inference endpoints',
      'Committed-use enterprise capacity discounts',
      'Automatic latency & cost fallback policies',
    ],
  },
];

export const WHY_THQ_POINTS = [
  {
    title: 'Governance-first',
    detail: 'Every action logged, every policy enforced in architecture.',
  },
  {
    title: 'Separation of concerns',
    detail: 'Ritvam governs. Sutra connects. MIRA infers.',
  },
  {
    title: 'Sovereign deployment',
    detail: 'SaaS, VPC, on-prem, or hybrid — you own the stack.',
  },
];

export const PLATFORM_STATS = [
  {
    value: 3,
    suffix: '',
    label: 'control-plane pillars',
    sublabel: 'governance · intelligence · inference',
  },
  {
    value: 0,
    suffix: '',
    label: 'data leaves your env',
    sublabel: 'on-prem & VPC are air-gapped',
  },
  {
    value: 5,
    suffix: '',
    label: 'open-source agents',
    sublabel: 'free on GitHub, best run governed',
  },
  {
    value: 4,
    suffix: '',
    label: 'deployment models',
    sublabel: 'SaaS · VPC · on-prem · hybrid',
  },
];

export const ENTERPRISE_INTEGRATIONS = [
  'Salesforce',
  'SAP',
  'AWS',
  'Microsoft Azure',
  'Google Cloud',
  'ServiceNow',
  'HubSpot',
  'Oracle',
  'Slack',
  'Microsoft 365',
  'Zoho',
  'Jira',
] as const;

export const FAQS: FaqItem[] = [
  {
    question: 'What is the Clarity2Cloud control plane?',
    answer:
      'Clarity2Cloud is enterprise AI infrastructure built around three distinct, auditable pillars: Ritvam for mandatory architectural governance, Sutra for permission-aware enterprise context and entity memory, and MIRA for sovereign inference routing.',
  },
  {
    question: 'Why is Ritvam mandatory?',
    answer:
      'Regulated enterprises cannot rely on prompt-level guardrails that an agent can bypass. Ritvam sits as a non-bypassable architectural chokepoint so every request enters and exits through deterministic policy, identity, and audit enforcement.',
  },
  {
    question: 'How is this different from building agents with Claude Code or Cursor?',
    answer:
      'Anyone can build an agent in a weekend with coding assistants. What a bank or regulated enterprise cannot buy off the shelf is the infrastructure underneath — the control plane that decides what an agent may do, what enterprise data it knows, and whose jurisdiction runs inference.',
  },
  {
    question: 'What deployment options are supported?',
    answer:
      'Clarity2Cloud supports four deployment models: fully managed SaaS, isolated Private VPC inside your own cloud account, air-gapped On-Premises appliances (backed by GPUMonk factory-new hardware), and Hybrid topologies that split the control plane across environments.',
  },
  {
    question: 'How does pricing work?',
    answer:
      'We price like infrastructure, not seats. Ritvam is the required annual anchor subscription tiered by governance scope. Sutra attaches via usage-banded subscriptions, MIRA attaches on consumption with committed-use discounts, and on-premises appliances are custom and SLA-backed.',
  },
  {
    question: 'Are the agents really free?',
    answer:
      'Yes. Our five open-source agents — SmartRFP, PitchCraft, ContentStudio, InvoiceFlow, and VerifyAgent — are free on GitHub. You can run them standalone or deploy them under Ritvam, Sutra, and MIRA for production governance.',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'enterprise-ai-adoption-playbook',
    date: 'Dec 12, 2026',
    readTime: '6 min read',
    title: 'Guide · Enterprise AI Adoption Playbook',
    excerpt:
      'A structured framework for moving AI initiatives from isolated pilots to governed production systems in regulated environments.',
    paragraphs: [
      'Moving artificial intelligence from isolated experimental pilots into governed enterprise production requires a rigorous, repeatable framework that addresses cloud readiness, data permissions, and security compliance simultaneously.',
      'Clarity2Cloud Technology advises enterprises on establishing foundational ingestion layers, role-based tool guardrails, and immutable audit trails before scaling agentic workflows across business units.',
      'By aligning executive sponsorship with strict infosec review checkpoints, organizations can eliminate operational drag and successfully scale AI workloads that pass the most stringent audits.',
    ],
  },
  {
    slug: 'on-premise-vs-cloud-ai-tco-framework',
    date: 'Nov 28, 2026',
    readTime: '8 min read',
    title: 'Analysis · On-Premise vs. Cloud AI: TCO Framework',
    excerpt:
      'How enterprise leaders evaluate total cost of ownership, latency, and security trade-offs between self-hosted infrastructure and cloud AI services.',
    paragraphs: [
      'Evaluating total cost of ownership (TCO) for enterprise AI requires weighing capital expenditure on dedicated GPU clusters against variable cloud API inference expenses and data egress fees.',
      'For banks, healthcare providers, and regulated buyers handling sensitive PII, on-premise hardware appliances deployed via GPUMonk combined with air-gapped control planes often deliver superior long-term economics and zero regulatory friction.',
      'Our architectural analysis provides decision-makers with quantitative trade-off models balancing token throughput, inference latency, compliance overhead, and infrastructure durability.',
    ],
  },
  {
    slug: 'data-residency-ai-governance-guide',
    date: 'Nov 14, 2026',
    readTime: '7 min read',
    title: 'Compliance · Data Residency & AI Governance Guide',
    excerpt:
      'Navigating data sovereignty, auditability, and regulatory requirements for enterprise AI workloads across India, the EU, and APAC.',
    paragraphs: [
      'Data residency regulations across India, the European Union, and the Asia-Pacific region mandate strict territorial control over where conversational prompts and context vectors are processed and stored.',
      'Clarity2Cloud helps organizations architect sovereign AI topologies that enforce boundary isolation, data masking, and automated consent tracking across every LLM call.',
      'With tamper-evident audit logs and role-scoped retrieval connectors, compliance officers gain complete visibility into model behavior and data access without slowing engineering velocity.',
    ],
  },
];

export const INSIGHTS_FAQS: { question: string; answer: string }[] = [
  {
    question: 'What does Clarity2Cloud consulting cover?',
    answer:
      'Clarity2Cloud Technology provides enterprise AI consulting services that help organizations plan, architect, and operationalize artificial intelligence across cloud, data, and security environments. Our practice covers Sovereign Intelligence, Elastic Infrastructure, Defensive AI, and AI First DevOps to make AI practical, measurable, and scalable in production.',
  },
  {
    question: 'How does Clarity2Cloud help enterprises move AI pilots into production?',
    answer:
      'We guide organizations from isolated experiments to production-ready AI systems by establishing pragmatic roadmaps aligned to ROI, engineering resilient cloud and data architectures, and embedding automated governance, security, and cost efficiency into daily operations.',
  },
];

export const CHANGELOG_ENTRIES: ChangelogEntry[] = [
  {
    id: 'release-2-4',
    release: 'Release 2.4',
    title: 'Ritvam Exit Guardrails & Immutable Ledger',
    date: 'Oct 21, 2026',
    headline: 'Deterministic output verification before response delivery',
    summary:
      'Added cryptographically chained audit entries and configurable PII/policy exit filters across all deployment models.',
    bullets: [
      'SHA-256 verifiable audit trail records on every agent and workforce execution.',
      'Zero-egress Private VPC telemetry exporter for SIEM integration.',
      'Updated VerifyAgent and InvoiceFlow open-source agent templates.',
    ],
  },
  {
    id: 'release-2-3',
    release: 'Release 2.3',
    title: 'Sutra Entity Graphs & Live Signals',
    date: 'Sep 30, 2026',
    headline: 'Permission-aware enterprise memory across 12 systems',
    summary:
      'Sutra now maintains live entity relationships across Salesforce, SAP, ServiceNow, Jira, and Microsoft 365.',
    bullets: [
      'Row-level access policies synchronized directly with enterprise identity providers.',
      'Live operational signals trigger Ritvam policy evaluations in real time.',
      'Support for Hybrid control planes splitting cloud context and on-prem inference.',
    ],
  },
  {
    id: 'release-2-2',
    release: 'Release 2.2',
    title: 'MIRA Early Access & GPUMonk Appliances',
    date: 'Sep 12, 2026',
    headline: 'Sovereign routing on India-hosted capacity and air-gapped racks',
    summary:
      'Opened Early Access waitlist for MIRA consumption routing alongside turnkey on-premises hardware sizing with GPUMonk.',
    bullets: [
      'Latency- and policy-aware routing across open-weight and frontier models.',
      'Factory-new GPUMonk hardware configurations with official manufacturer warranty.',
      'Initial release of SmartRFP, PitchCraft, and ContentStudio on GitHub.',
    ],
  },
];

export interface RitvamCapability {
  id: string;
  title: string;
  description: string;
}

export interface RitvamPrinciple {
  id: string;
  title: string;
  description: string;
}

export const RITVAM_CAPABILITIES: RitvamCapability[] = [
  {
    id: 'model-access',
    title: 'Model access control',
    description:
      'Control which teams and agents can use which LLMs — enforced per role, sensitivity, and cost policy.',
  },
  {
    id: 'prompt-policies',
    title: 'Prompt policies',
    description:
      'Block injection, jailbreaks, and policy-violating inputs before they reach a model.',
  },
  {
    id: 'data-access',
    title: 'Data access policies',
    description:
      'Control which agents read which sources per tenant. Disconnecting an integration stops it immediately.',
  },
  {
    id: 'execution-rights',
    title: 'Agent execution rights',
    description:
      'Define what each agent may do — not just which model it uses. Block bulk actions and sensitive operations at the enforcement layer.',
  },
  {
    id: 'approval-workflows',
    title: 'Approval workflows',
    description:
      'High-risk and bulk actions pause for human sign-off. Every approval is logged with a durable, auditable record.',
  },
  {
    id: 'human-escalations',
    title: 'Human escalations',
    description:
      'Edge cases and policy violations route to human supervisors. Agents surface uncertainty; humans decide.',
  },
  {
    id: 'audit-trails',
    title: 'Audit trails',
    description:
      'Every governance event writes an immutable row — policy changes, blocks, approvals, access denials. Ready for compliance reviews.',
  },
  {
    id: 'compliance-controls',
    title: 'Compliance controls',
    description:
      'Evidence-grade governance artifacts for BFSI, legal, and regulated buyers.',
  },
];

export const RITVAM_PRINCIPLES: RitvamPrinciple[] = [
  {
    id: 'architectural',
    title: 'Architectural, not advisory',
    description:
      "Enforcement sits at a chokepoint an agent cannot bypass. An agent that simply doesn't call the governance layer is still governed.",
  },
  {
    id: 'fail-safe',
    title: 'Critical controls fail safe',
    description:
      'A control disabled whenever the governance server is unreachable is not a real control. Critical guardrails (data exfiltration, injection) fail closed even offline. Lower-severity checks remain fail-open.',
  },
  {
    id: 'artifacts-persist',
    title: 'Compliance artifacts persist',
    description:
      'The audit trail, retention, and approval records are the evidence a security questionnaire asks for. Two-year retention, queryable via API — table stakes, not polish.',
  },
  {
    id: 'layered-guardrails',
    title: 'Guardrails are layered',
    description:
      'Deterministic rules are the cheap, fast first pass. A semantic/classifier layer backs them for the categories that matter most — injection, exfiltration, impersonation.',
  },
];

export const RITVAM_PROBLEMS: string[] = [
  'Employees are using unmanaged AI tools with no visibility.',
  'Agents are executing automated workflows outside IT controls.',
  'Sensitive data is moving through systems with no audit trail.',
];

export const RITVAM_FAQS: FaqItem[] = [
  {
    question: 'What is Ritvam?',
    answer:
      "Ritvam is Clarity2Cloud's governance plane — providing centralised control over every AI agent, model call, and automated action in your enterprise, backed by an immutable audit trail built for BFSI, legal, and regulated buyers.",
  },
  {
    question: 'Can an agent bypass Ritvam?',
    answer:
      "No. Enforcement sits at an architectural chokepoint in front of every LLM call and tool action rather than inside prompts. Even an agent that attempts not to call the governance layer remains governed.",
  },
  {
    question: 'What happens when the governance server is unreachable?',
    answer:
      'Critical guardrails covering data exfiltration and prompt injection are designed to fail closed even offline, while lower-severity checks remain fail-open so teams keep moving safely.',
  },
  {
    question: 'How does the audit trail work?',
    answer:
      'Every governance event — including policy changes, blocks, approvals, and access denials — writes an immutable row. Records retain for two years and are queryable via API for security reviews and compliance audits.',
  },
  {
    question: 'What kinds of approval workflows are supported?',
    answer:
      'High-risk and bulk actions automatically pause for human sign-off, while edge cases and policy violations escalate to human supervisors. Every decision produces a durable, auditable approval record.',
  },
  {
    question: 'Is Ritvam suitable for regulated industries?',
    answer:
      'Yes. Ritvam is purpose-built for BFSI, legal, and regulated enterprises that require deterministic enforcement, tenant-scoped data access, and evidence-grade compliance artifacts.',
  },
  {
    question: 'Can we define custom governance policies?',
    answer:
      'Yes. Set guardrails once across model access, prompt policies, tenant data sources, and agent execution rights, and enforce them uniformly across every model, agent, and workflow.',
  },
];

export interface SutraPlane {
  id: string;
  priority: string;
  title: string;
  description: string;
}

export interface SutraFlow {
  id: string;
  step: string;
  title: string;
  mechanism: string;
  description: string;
}

export interface SutraIntegrationCategory {
  id: string;
  category: string;
  systems: string;
}

export interface SutraOutcome {
  id: string;
  title: string;
  description: string;
}

export const SUTRA_PLANES: SutraPlane[] = [
  {
    id: 'knowledge-plane',
    priority: '01 — First priority',
    title: 'Knowledge Plane',
    description:
      'Documents, SOPs, and structured records — ingested, chunked, embedded, and indexed for semantic retrieval. Every agent query starts here.',
  },
  {
    id: 'memory-plane',
    priority: '02 — Second priority',
    title: 'Memory Plane',
    description:
      "Entity graphs, interaction history, and derived preferences. The layer agents read to understand who they're serving and how the organisation works.",
  },
  {
    id: 'telemetry-plane',
    priority: '03 — Third priority',
    title: 'Telemetry Plane',
    description:
      'Behavioural signals and governance feeds — analytics and risk data that rides the same substrate, sequenced after retrieval and reasoning.',
  },
];

export const SUTRA_FLOWS: SutraFlow[] = [
  {
    id: 'internal-ingestion',
    step: '01',
    title: 'Clarity2Cloud Apps → Sutra',
    mechanism: 'Internal ingestion',
    description:
      'First-party apps emit events through a versioned ingestion API. SmartRFP, PitchCraft, and ContentStudio feed Sutra directly — not via MCP.',
  },
  {
    id: 'mcp-federation',
    step: '02',
    title: 'External Systems → Context',
    mechanism: 'MCP federation',
    description:
      'CRM, ERP, and ITSM connect as federated live queries. Data stays in the source system; Sutra queries it at the moment an agent needs it.',
  },
  {
    id: 'context-serving',
    step: '03',
    title: 'Agents & Ritvam → Sutra',
    mechanism: 'Context serving',
    description:
      'Sutra exposes an MCP server and native context API. Every agent and Ritvam become MCP clients — context flows from a single governed layer.',
  },
];

export const SUTRA_INTEGRATIONS: SutraIntegrationCategory[] = [
  {
    id: 'crm',
    category: 'CRM',
    systems: 'Salesforce, HubSpot, Zoho and more.',
  },
  {
    id: 'erp',
    category: 'ERP',
    systems: 'SAP, Oracle, Microsoft Dynamics.',
  },
  {
    id: 'cloud',
    category: 'Cloud Platforms',
    systems: 'AWS, Azure, GCP native integrations.',
  },
  {
    id: 'comms',
    category: 'Communication',
    systems: 'Slack, Teams, email and calendar.',
  },
];

export const SUTRA_OUTCOMES: SutraOutcome[] = [
  {
    id: 'eliminate-silos',
    title: 'Eliminate Knowledge Silos',
    description:
      'One searchable substrate across documents, CRM, SOPs, and proposals. Every team works from the same truth.',
  },
  {
    id: 'faster-workflows',
    title: 'Faster Cross-Team Workflows',
    description:
      'Shared context means fewer duplicate requests and no repeated searches for information the organisation already holds.',
  },
  {
    id: 'grounded-ai',
    title: 'Grounded AI Responses',
    description:
      'Every agent reads from live organisational data — not generic model assumptions. Responses are accurate and context-specific.',
  },
  {
    id: 'compliance-governance',
    title: 'Compliance-Ready Governance',
    description:
      'Every context read is tracked, access policies enforced per role, and audit trails generated for SOC 2, GDPR, and BFSI automatically.',
  },
  {
    id: 'institutional-knowledge',
    title: 'Institutional Knowledge On-Demand',
    description:
      "Past answers, proposals, and decisions are instantly retrievable. Teams retrieve and adapt — they don't recreate from scratch.",
  },
  {
    id: 'continuous-intelligence',
    title: 'Continuously Improving Intelligence',
    description:
      'Agent interaction signals feed back into Sutra, making the knowledge base progressively richer with every use.',
  },
];

export const SUTRA_PROBLEMS: string[] = [
  "Agents hallucinate because they don't know your business",
  "Cross-app workflows break — entities don't resolve across systems",
  'Every agent call is blind to what happened in the one before',
  "Governance can't reason about context it never stored",
];

export const SUTRA_FAQS: FaqItem[] = [
  {
    question: 'What is Sutra?',
    answer:
      "Sutra is Clarity2Cloud's context and memory layer — a single tenant-isolated substrate combining semantic retrieval, entity memory graphs, and telemetry so every agent, AI worker, and Ritvam policy operates on real enterprise context.",
  },
  {
    question: 'Why is it called Sutra?',
    answer:
      'Sutra means thread — the unifying thread that weaves together documents, operational systems, entity relationships, and interaction memory across every AI workflow in your enterprise.',
  },
  {
    question: 'What are the three planes of Sutra?',
    answer:
      'Sutra runs three logical planes over one tenant-isolated store: the Knowledge Plane (first priority, semantic retrieval over documents and SOPs), the Memory Plane (second priority, entity graphs and interaction history), and the Telemetry Plane (third priority, behavioural signals and governance feeds).',
  },
  {
    question: 'Does Sutra copy data from our systems?',
    answer:
      'No unnecessary duplication. External CRM, ERP, and ITSM systems connect via MCP federation as live queries so data remains in your source systems while Sutra queries it when an agent needs it, alongside versioned internal ingestion for first-party Clarity2Cloud apps.',
  },
  {
    question: 'How is sensitive data protected in Sutra?',
    answer:
      'All three planes share one tenant-isolated store with strict role-based access enforcement, tracked context reads, and automated audit trail generation aligned to SOC 2, GDPR, and BFSI requirements.',
  },
  {
    question: 'How does it work across multiple apps?',
    answer:
      'First-party apps like SmartRFP, PitchCraft, and ContentStudio emit structured events through a versioned ingestion API, while external tools connect via MCP federation. Sutra resolves entities across systems and exposes an MCP server and native context API for every agent and Ritvam.',
  },
  {
    question: 'What deployment modes are supported?',
    answer:
      'Sutra deploys alongside Ritvam across SaaS, Private VPC inside your own cloud account, air-gapped On-Premises appliances, and Hybrid enterprise topologies.',
  },
  {
    question: 'Can we connect our own knowledge sources?',
    answer:
      'Yes. Connect internal documents, SOPs, structured records, CRM, ERP, cloud platforms, and communication tools via Sutra ingestion pipelines and MCP federation.',
  },
];

export type PartnerCategoryId =
  | 'sovereign'
  | 'elastic'
  | 'defensive'
  | 'devops';

export interface PartnerCategory {
  id: PartnerCategoryId;
  label: string;
  description: string;
}

export interface TrustPartner {
  id: string;
  name: string;
  category: PartnerCategoryId;
  role: string;
  accent: string;
}

export const PARTNER_CATEGORIES: PartnerCategory[] = [
  {
    id: 'sovereign',
    label: 'Sovereign Intelligence',
    description:
      'Foundational AI, model, and data platforms enabling compliant enterprise intelligence.',
  },
  {
    id: 'elastic',
    label: 'Elastic AI Infrastructure',
    description:
      'Hyperscale cloud, compute, and digital workplace platforms.',
  },
  {
    id: 'defensive',
    label: 'Defensive AI & Data Resilience',
    description:
      'Cloud-native, zero-trust, and enterprise security platforms.',
  },
  {
    id: 'devops',
    label: 'AI-First DevOps & Operations',
    description:
      'Observability, service management, and operational tooling.',
  },
];

export const TRUST_PARTNERS: TrustPartner[] = [
  // Sovereign Intelligence
  {
    id: 'gemini',
    name: 'Gemini',
    category: 'sovereign',
    role: 'Multimodal enterprise reasoning, long-context synthesis & grounded workflows',
    accent: '#4285F4',
  },
  {
    id: 'openai',
    name: 'OpenAI',
    category: 'sovereign',
    role: 'Frontier reasoning models, structured tool calling & enterprise API governance',
    accent: '#10A37F',
  },
  {
    id: 'neysa',
    name: 'Neysa',
    category: 'sovereign',
    role: 'Sovereign AI cloud acceleration, managed GPU fabrics & regional compliance',
    accent: '#6366F1',
  },
  {
    id: 'nebius',
    name: 'Nebius',
    category: 'sovereign',
    role: 'Dedicated AI compute clusters, sovereign model training & high-throughput inference',
    accent: '#2563EB',
  },
  {
    id: 'modal',
    name: 'Modal',
    category: 'sovereign',
    role: 'Serverless GPU containers, fast cold-start inference & elastic Python pipelines',
    accent: '#22C55E',
  },
  {
    id: 'huggingface',
    name: 'Hugging Face',
    category: 'sovereign',
    role: 'Private open-weight model hub and compliant fine-tuning pipelines',
    accent: '#FF9D00',
  },
  {
    id: 'databricks',
    name: 'Databricks',
    category: 'sovereign',
    role: 'Mosaic AI & Unity Catalog for governed lakehouse intelligence',
    accent: '#FF3621',
  },

  // Elastic AI Infrastructure
  {
    id: 'nvidia',
    name: 'NVIDIA',
    category: 'elastic',
    role: 'NIM inference microservices, TensorRT-LLM & accelerated GPU compute fabrics',
    accent: '#76B900',
  },
  {
    id: 'dell',
    name: 'Dell',
    category: 'elastic',
    role: 'PowerEdge AI Factory servers, enterprise storage & validated hybrid clusters',
    accent: '#007DB8',
  },
  {
    id: 'truenas',
    name: 'TrueNAS',
    category: 'elastic',
    role: 'High-throughput ZFS enterprise data lakes & resilient on-prem AI storage',
    accent: '#0095D5',
  },
  {
    id: 'cisco',
    name: 'Cisco',
    category: 'elastic',
    role: 'AI-ready data center switching, Nexus fabrics & unified hybrid networking',
    accent: '#049FD9',
  },
  {
    id: 'grandstream',
    name: 'Grandstream',
    category: 'elastic',
    role: 'Enterprise edge networking, unified communications & branch connectivity',
    accent: '#0066B3',
  },
  {
    id: 'gigabyte',
    name: 'GIGABYTE',
    category: 'elastic',
    role: 'High-density GPU server chassis & liquid-cooled enterprise AI nodes',
    accent: '#005BAC',
  },
  {
    id: 'supermicro',
    name: 'Supermicro',
    category: 'elastic',
    role: 'Rack-scale HGX/MGX GPU systems & energy-efficient data center compute',
    accent: '#C8102E',
  },
  {
    id: 'asus',
    name: 'ASUS',
    category: 'elastic',
    role: 'ESC GPU server platforms, workstation inference nodes & enterprise hardware',
    accent: '#00539B',
  },
  {
    id: 'aws',
    name: 'AWS',
    category: 'elastic',
    role: 'Amazon Bedrock, SageMaker & Nitro private enclave compute',
    accent: '#FF9900',
  },
  {
    id: 'azure',
    name: 'Azure',
    category: 'elastic',
    role: 'Private OpenAI endpoints, AKS GPU pools & Microsoft enterprise cloud',
    accent: '#0078D4',
  },
  {
    id: 'gcp',
    name: 'Google Cloud',
    category: 'elastic',
    role: 'Vertex AI, TPU/GPU clusters & BigQuery enterprise pipelines',
    accent: '#4285F4',
  },

  // Defensive AI & Data Resilience
  {
    id: 'paloalto',
    name: 'Palo Alto Networks',
    category: 'defensive',
    role: 'AI Runtime Security, Prisma Cloud posture & zero-trust perimeter defense',
    accent: '#FA582D',
  },
  {
    id: 'fortinet',
    name: 'Fortinet',
    category: 'defensive',
    role: 'Next-gen firewalling, FortiSASE & automated network segmentation',
    accent: '#EE3124',
  },
  {
    id: 'sophos',
    name: 'Sophos',
    category: 'defensive',
    role: 'Managed detection & response (MDR) and adaptive endpoint protection',
    accent: '#005EB8',
  },
  {
    id: 'okta',
    name: 'Okta',
    category: 'defensive',
    role: 'Enterprise SSO, agent identity delegation & scoped RBAC',
    accent: '#007DC1',
  },
  {
    id: 'hexnode',
    name: 'Hexnode',
    category: 'defensive',
    role: 'Unified endpoint management (UEM) & zero-touch device compliance',
    accent: '#3B82F6',
  },
  {
    id: 'syteca',
    name: 'Syteca',
    category: 'defensive',
    role: 'Insider risk management, session auditing & privileged access monitoring',
    accent: '#4F46E5',
  },
  {
    id: 'acronis',
    name: 'Acronis',
    category: 'defensive',
    role: 'Immutable cyber backup, ransomware recovery & workload resilience',
    accent: '#00204D',
  },
  {
    id: 'wiz',
    name: 'Wiz',
    category: 'defensive',
    role: 'AI Security Posture Management (AI-SPM) & cloud risk graph',
    accent: '#2B6AFF',
  },
  {
    id: 'rubrik',
    name: 'Rubrik',
    category: 'defensive',
    role: 'Zero-trust data security, cyber recovery & AI dataset resilience',
    accent: '#00B2A9',
  },
  {
    id: 'cloudflare',
    name: 'Cloudflare',
    category: 'defensive',
    role: 'Zero-trust AI Gateway, edge DLP & prompt anomaly filtering',
    accent: '#F38020',
  },
  {
    id: 'tailscale',
    name: 'Tailscale',
    category: 'defensive',
    role: 'WireGuard mesh networking for private VPCs & air-gapped AI access',
    accent: '#18181B',
  },

  // AI-First DevOps & Operations
  {
    id: 'postman',
    name: 'Postman',
    category: 'devops',
    role: 'Automated API contract testing, AI agent endpoint governance & collections',
    accent: '#FF6C37',
  },
  {
    id: 'perforce',
    name: 'Perforce',
    category: 'devops',
    role: 'High-scale version control, artifact traceability & release orchestration',
    accent: '#00A3E0',
  },
  {
    id: 'newrelic',
    name: 'New Relic',
    category: 'devops',
    role: 'Full-stack APM, LLM token telemetry & real-time latency diagnostics',
    accent: '#1CE783',
  },
  {
    id: 'solarwinds',
    name: 'SolarWinds',
    category: 'devops',
    role: 'Hybrid infrastructure monitoring, network observability & ITSM operations',
    accent: '#F99D1C',
  },
  {
    id: 'vunet',
    name: 'VuNet',
    category: 'devops',
    role: 'Business-journey observability & AI-driven anomaly correlation',
    accent: '#0EA5E9',
  },
  {
    id: 'openobserve',
    name: 'OpenObserve',
    category: 'devops',
    role: 'High-efficiency log, trace & metrics pipelines for AI workloads',
    accent: '#F59E0B',
  },
  {
    id: 'autonomops',
    name: 'AutonomOps AI',
    category: 'devops',
    role: 'Autonomous incident triage, self-healing runbooks & AIOps automation',
    accent: '#7C3AED',
  },
  {
    id: 'elastic',
    name: 'Elastic',
    category: 'devops',
    role: 'Vector search, RAG indexing & unified enterprise observability',
    accent: '#00BFB3',
  },
];




import React from 'react';
import { Check, Cpu, Database, ShieldCheck } from 'lucide-react';
import { ThqMark } from './BrandIcons';

export type ScreenMode = 'ritvam' | 'sutra' | 'mira' | 'flow';

export function ControlPlaneScreen({
  mode = 'ritvam',
  onSelectMode,
}: {
  mode?: ScreenMode;
  onSelectMode?: (next: ScreenMode) => void;
}) {
  const navItems: { id: ScreenMode; label: string; icon: React.ReactNode }[] = [
    { id: 'ritvam', label: 'Ritvam · Governance', icon: <ShieldCheck className="w-3.5 h-3.5" /> },
    { id: 'sutra', label: 'Sutra · Context', icon: <Database className="w-3.5 h-3.5" /> },
    { id: 'mira', label: 'MIRA · Routing', icon: <Cpu className="w-3.5 h-3.5" /> },
    { id: 'flow', label: 'Request Flow', icon: <Check className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="ui-surface relative size-full flex overflow-hidden text-left">
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_75%_25%,rgba(18,163,107,0.14),transparent)]"
      />

      {/* Left Sidebar inside Laptop OS */}
      <aside className="relative w-[178px] shrink-0 border-r border-white/[0.08] bg-[#0a0c0e] p-3 flex flex-col">
        <div className="mb-5 flex items-center gap-2 px-1.5 pt-1">
          <ThqMark className="w-5 h-5" />
          <span className="font-display text-[13px] font-semibold text-white">Clarity2Cloud</span>
        </div>

        <p className="mb-2 px-2 text-[10px] font-mono uppercase tracking-[0.12em] text-[#8a919c]">
          Control Plane
        </p>

        <div className="space-y-1">
          {navItems.map((item) => {
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectMode?.(item.id)}
                className={`w-full flex items-center gap-2 rounded-md px-2 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-white/[0.08] text-white'
                    : 'text-[#8a919c] hover:text-zinc-200 hover:bg-white/[0.03]'
                }`}
              >
                <span className={active ? 'text-[#12a36b]' : 'text-[#8a919c]'}>{item.icon}</span>
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>

        <p className="mb-1.5 mt-5 px-2 text-[10px] font-mono uppercase tracking-[0.12em] text-[#8a919c]">
          Active Agents
        </p>
        <div className="space-y-1 px-2 text-[11px] text-[#8a919c]">
          <div className="flex items-center justify-between">
            <span>VerifyAgent</span>
            <span className="text-[#8ff0c4] font-mono text-[10px]">ON</span>
          </div>
          <div className="flex items-center justify-between">
            <span>InvoiceFlow</span>
            <span className="text-[#8ff0c4] font-mono text-[10px]">ON</span>
          </div>
          <div className="flex items-center justify-between">
            <span>SmartRFP</span>
            <span className="text-[#8ff0c4] font-mono text-[10px]">ON</span>
          </div>
        </div>

        <div className="mt-auto rounded-lg border border-white/[0.08] bg-[#12151a] p-2.5">
          <p className="text-[11px] font-medium text-white">Private VPC · India</p>
          <p className="text-[10px] text-[#8a919c]">0 bytes egress</p>
        </div>
      </aside>

      {/* Main Content Area inside Laptop Screen */}
      <div className="relative flex-1 min-w-0 flex flex-col">
        <div className="flex h-11 items-center justify-between border-b border-white/[0.08] px-5">
          <span className="text-[12px] font-semibold text-white">
            {mode === 'ritvam' && 'Ritvam · Mandatory Governance Chokepoint'}
            {mode === 'sutra' && 'Sutra · Enterprise Context & Entity Graph'}
            {mode === 'mira' && 'MIRA · Sovereign Inference Router'}
            {mode === 'flow' && 'Live Request Trace · Entry to Exit Governance'}
          </span>
          <span className="font-mono text-[10px] text-[#8ff0c4]">Audit Trail Active</span>
        </div>

        <div className="flex-1 p-5 space-y-4 overflow-hidden">
          {mode === 'ritvam' && (
            <>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { k: 'Policy Enforcement', v: '100%', sub: 'Non-bypassable' },
                  { k: 'Blocked Injections', v: '142', sub: 'Last 30 days' },
                  { k: 'Audit Integrity', v: 'SHA-256', sub: 'Immutable ledger' },
                ].map((stat) => (
                  <div
                    key={stat.k}
                    className="rounded-xl border border-white/[0.08] bg-[#15181d] p-3"
                  >
                    <p className="text-[10px] text-[#8a919c]">{stat.k}</p>
                    <p className="num mt-1 text-xl font-semibold text-white">{stat.v}</p>
                    <p className="text-[10px] text-[#8ff0c4] mt-0.5">{stat.sub}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#15181d] p-3.5 space-y-2.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-medium text-white">Recent Chokepoint Evaluations</span>
                  <span className="font-mono text-[10px] text-[#8a919c]">Live stream</span>
                </div>
                {[
                  ['AUD-44901', 'VerifyAgent · KYC Check', 'Entry + Exit verified · 312ms'],
                  ['AUD-44900', 'InvoiceFlow · SAP PO Match', 'Treasury gate passed · 284ms'],
                  ['AUD-44899', 'SmartRFP · Bid Matrix', 'NDA scope enforced · 418ms'],
                ].map(([id, name, note]) => (
                  <div
                    key={id}
                    className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-[#0d0f12] px-3 py-2 text-[11px]"
                  >
                    <div>
                      <span className="font-mono text-[#12a36b] mr-2">{id}</span>
                      <span className="text-zinc-200">{name}</span>
                    </div>
                    <span className="font-mono text-[10px] text-[#8a919c]">{note}</span>
                  </div>
                ))}
              </div>
            </>
          )}

          {mode === 'sutra' && (
            <>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { k: 'Indexed Systems', v: '12', sub: 'SAP, Salesforce, M365' },
                  { k: 'Entity Nodes', v: '4.8M', sub: 'Permission-scoped' },
                  { k: 'Context Latency', v: '38ms', sub: 'Live graph retrieval' },
                ].map((stat) => (
                  <div
                    key={stat.k}
                    className="rounded-xl border border-white/[0.08] bg-[#15181d] p-3"
                  >
                    <p className="text-[10px] text-[#8a919c]">{stat.k}</p>
                    <p className="num mt-1 text-xl font-semibold text-white">{stat.v}</p>
                    <p className="text-[10px] text-[#8ff0c4] mt-0.5">{stat.sub}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-[#15181d] p-3.5 space-y-2.5">
                <p className="text-[11px] font-medium text-white">Enterprise Memory & Live Signals</p>
                {[
                  ['SAP ERP Ledger', 'Vendor & PO entity graph synced', 'RBAC enforced'],
                  ['Salesforce + HubSpot', 'Account hierarchy & renewal policy', 'Live webhook'],
                  ['ServiceNow + Jira', 'Incident lineage & compliance SLA', 'Indexed'],
                ].map(([src, desc, tag]) => (
                  <div
                    key={src}
                    className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-[#0d0f12] px-3 py-2 text-[11px]"
                  >
                    <div>
                      <span className="text-white font-medium mr-2">{src}</span>
                      <span className="text-[#8a919c]">{desc}</span>
                    </div>
                    <span className="font-mono text-[10px] text-[#8ff0c4]">{tag}</span>
                  </div>
                ))}
              </div>
            </>
          )}

          {mode === 'mira' && (
            <>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { k: 'Hosting Jurisdiction', v: 'India', sub: 'Sovereign capacity' },
                  { k: 'Data Egress', v: '0%', sub: 'VPC & air-gapped' },
                  { k: 'Model Routing', v: 'Multi', sub: 'Open-weight + frontier' },
                ].map((stat) => (
                  <div
                    key={stat.k}
                    className="rounded-xl border border-white/[0.08] bg-[#15181d] p-3"
                  >
                    <p className="text-[10px] text-[#8a919c]">{stat.k}</p>
                    <p className="num mt-1 text-xl font-semibold text-white">{stat.v}</p>
                    <p className="text-[10px] text-[#8ff0c4] mt-0.5">{stat.sub}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-[#15181d] p-3.5 space-y-2.5">
                <p className="text-[11px] font-medium text-white">Active Routing Policies</p>
                {[
                  ['Regulated PII / KYC', 'Llama-3.3-70B · Mumbai Rack', '142ms'],
                  ['RFP Compliance Synthesis', 'Qwen-2.5-72B · Private VPC', '210ms'],
                  ['Air-Gapped On-Prem', 'GPUMonk Dedicated Cluster', '94ms'],
                ].map(([route, target, lat]) => (
                  <div
                    key={route}
                    className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-[#0d0f12] px-3 py-2 text-[11px]"
                  >
                    <div>
                      <span className="text-white font-medium mr-2">{route}</span>
                      <span className="text-[#8a919c]">{target}</span>
                    </div>
                    <span className="font-mono text-[10px] text-[#8ff0c4]">{lat}</span>
                  </div>
                ))}
              </div>
            </>
          )}

          {mode === 'flow' && (
            <div className="space-y-2">
              {[
                ['01', 'User Query', 'Principal authenticated & scope resolved'],
                ['02', 'Ritvam · Entry governance', 'Input validation, RBAC & injection guardrails'],
                ['03', 'Sutra + MIRA Execution', 'Enterprise memory + sovereign inference routing'],
                ['04', 'Ritvam · Exit governance', 'Output guardrails & immutable SHA-256 audit log'],
                ['05', 'Final Response', 'Returned — fully logged, 0 bytes outside policy'],
              ].map(([step, title, detail]) => (
                <div
                  key={step}
                  className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#15181d] px-3.5 py-2.5 text-[11px]"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[#12a36b] font-semibold">{step}</span>
                    <div>
                      <p className="text-white font-medium">{title}</p>
                      <p className="text-[#8a919c] text-[10px]">{detail}</p>
                    </div>
                  </div>
                  <Check className="w-3.5 h-3.5 text-[#8ff0c4]" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

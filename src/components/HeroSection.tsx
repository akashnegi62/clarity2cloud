import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { DEPLOYMENT_MODELS, PageRoute } from '../data/verityData';
import { AnimatedText, RollingButton, VERITY_EASE, VERITY_SPRING } from './MotionPrimitives';

interface HeroSectionProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const [selectedModel, setSelectedModel] = useState(DEPLOYMENT_MODELS[0].id);

  const activeDeployment =
    DEPLOYMENT_MODELS.find((m) => m.id === selectedModel) ?? DEPLOYMENT_MODELS[0];

  return (
    <section id="top" className="relative overflow-hidden bg-black text-white pt-28 pb-20 sm:pt-36 sm:pb-28">
      {/* Moving uploaded hero background image rendered in high-contrast monochrome behind black scrim */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/assets/aistudio/download_26433d77.png"
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center grayscale contrast-125 opacity-35 animate-hero-wave select-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/60 to-black" />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        {/* Hero Proposition */}
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: VERITY_EASE }}
            className="mb-5 flex justify-center"
          >
            <p className="eyebrow text-zinc-400">
              Ritvam governs · Sutra connects · MIRA infers
            </p>
          </motion.div>

          <AnimatedText
            as="h1"
            immediate
            delay={0.05}
            className="display text-[clamp(2.55rem,5.8vw,4.75rem)] font-semibold leading-[1.02] text-white [text-wrap:balance]"
            lines={[
              { text: 'AI tools are abundant.' },
              { text: 'AI infrastructure is missing.' },
            ]}
          />

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: VERITY_EASE }}
            className="mx-auto mt-6 max-w-2xl text-base sm:text-[19px] leading-relaxed text-zinc-300"
          >
            One governed, auditable, sovereignly-deployable platform that a regulated
            enterprise’s compliance, risk, and infosec teams will actually sign off on.
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: VERITY_EASE }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
          >
            <RollingButton
              variant="inverse"
              onClick={() => onNavigate('dashboard')}
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Go to Dashboard
            </RollingButton>
            <RollingButton
              variant="secondary-dark"
              onClick={() => onNavigate('home', 'architecture')}
            >
              See the Architecture
            </RollingButton>
          </motion.div>
        </div>

        {/* 4 Deployment Models */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {DEPLOYMENT_MODELS.map((model, idx) => {
            const active = model.id === selectedModel;
            return (
              <motion.button
                key={model.id}
                type="button"
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.2 + idx * 0.05, ease: VERITY_EASE }}
                whileHover={prefersReduced ? undefined : { y: -4 }}
                whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                onClick={() => setSelectedModel(model.id)}
                className={`text-left rounded-2xl border p-5 sm:p-6 transition-colors duration-200 cursor-pointer ${
                  active
                    ? 'border-white bg-white text-black shadow-[0_20px_40px_-20px_rgba(255,255,255,0.25)]'
                    : 'border-white/15 bg-zinc-950/80 text-white hover:border-white/35 hover:bg-zinc-900'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-lg font-semibold">{model.name}</h2>
                  {active && (
                    <motion.span
                      initial={prefersReduced ? false : { scale: 0.4, rotate: -25, opacity: 0 }}
                      animate={{ scale: 1, rotate: 0, opacity: 1 }}
                      transition={VERITY_SPRING}
                      className="inline-flex shrink-0"
                    >
                      <CheckCircle2 className="w-4 h-4 text-black shrink-0" />
                    </motion.span>
                  )}
                </div>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    active ? 'text-zinc-700' : 'text-zinc-400'
                  }`}
                >
                  {model.summary}
                </p>
                <p
                  className={`mt-4 pt-3 border-t font-mono text-[11px] ${
                    active ? 'border-black/10 text-zinc-600' : 'border-white/10 text-zinc-500'
                  }`}
                >
                  {model.jurisdiction}
                </p>
              </motion.button>
            );
          })}
        </div>

        <div className="mt-4 rounded-2xl border border-white/15 bg-zinc-950/90 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2.5 text-zinc-300">
            <span className="font-mono font-semibold text-white">{activeDeployment.name}</span>
            <span className="text-zinc-600" aria-hidden="true">
              ·
            </span>
            <span>{activeDeployment.isolation}</span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('brief')}
            className="text-left sm:text-right font-medium text-white hover:text-zinc-300 transition-colors cursor-pointer"
          >
            Request {activeDeployment.name} architecture brief →
          </button>
        </div>
      </div>
    </section>
  );
}

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, Play, RotateCcw } from 'lucide-react';
import { FLOW_STAGES } from '../data/verityData';
import {
  AnimatedText,
  BlackWaveBackdrop,
  Reveal,
  VERITY_EASE,
  VERITY_SPRING,
} from './MotionPrimitives';

export function UseCasesSection() {
  const prefersReduced = useReducedMotion();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [isSimulating, setIsSimulating] = useState(false);
  const current = FLOW_STAGES[selectedIdx] ?? FLOW_STAGES[0];

  useEffect(() => {
    if (!isSimulating) return;
    if (selectedIdx >= FLOW_STAGES.length - 1) {
      const doneTimer = window.setTimeout(() => setIsSimulating(false), 750);
      return () => window.clearTimeout(doneTimer);
    }
    const timer = window.setTimeout(() => {
      setSelectedIdx((prev) => prev + 1);
    }, 700);
    return () => window.clearTimeout(timer);
  }, [isSimulating, selectedIdx]);

  const startSimulation = () => {
    setSelectedIdx(0);
    setIsSimulating(true);
  };

  return (
    <section id="architecture" className="relative overflow-hidden py-20 sm:py-28 bg-black text-white border-t border-white/15">
      <BlackWaveBackdrop />
      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="eyebrow text-zinc-400">How it works</p>
              <AnimatedText
                as="h2"
                className="display mt-3 text-3xl sm:text-4xl lg:text-[2.9rem] font-semibold leading-[1.08] text-white [text-wrap:balance]"
                lines={[{ text: 'In through governance. Out through governance.' }]}
              />
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-300">
                Every request enters through Ritvam and leaves through Ritvam. Sutra supplies
                context, MIRA routes inference — the governance chokepoint wraps the whole flow.
              </p>
            </div>
            <motion.button
              type="button"
              onClick={startSimulation}
              whileHover={prefersReduced ? undefined : { y: -1.5, scale: 1.02 }}
              whileTap={prefersReduced ? undefined : { scale: 0.975 }}
              transition={VERITY_SPRING}
              className="group inline-flex items-center gap-2 rounded-full border border-white bg-white px-4 py-2.5 text-xs sm:text-sm font-medium text-black hover:bg-zinc-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {isSimulating ? (
                <>
                  <RotateCcw className="w-4 h-4 animate-spin text-black" />
                  Tracing request...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 text-black transition-transform duration-200 group-hover:scale-110" />
                  Simulate governed request
                </>
              )}
            </motion.button>
          </div>
        </Reveal>

        {/* 5-stage Request Flow Selector */}
        <div className="mt-12 space-y-4">
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3"
            role="tablist"
            aria-label="Request flow stages"
          >
            {FLOW_STAGES.map((stage, idx) => {
              const isActive = idx === selectedIdx;
              const isPassed = idx < selectedIdx;
              return (
                <motion.button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  whileHover={prefersReduced ? undefined : { y: -3 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                  transition={VERITY_SPRING}
                  onClick={() => {
                    setIsSimulating(false);
                    setSelectedIdx(idx);
                  }}
                  className={`relative w-full text-left rounded-2xl p-4 sm:p-5 transition-colors cursor-pointer border flex flex-col justify-between ${
                    isActive
                      ? 'border-white bg-zinc-900 shadow-[0_14px_30px_-18px_rgba(255,255,255,0.22)]'
                      : 'border-white/15 bg-zinc-950 hover:bg-zinc-900/80'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="flow-stage-indicator"
                      transition={{ duration: 0.24, ease: VERITY_EASE }}
                      className="absolute inset-0 rounded-2xl border-2 border-white pointer-events-none"
                    />
                  )}
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-white font-semibold">
                        {stage.stage}
                      </span>
                      {isPassed && (
                        <motion.span
                          initial={prefersReduced ? false : { scale: 0.4, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={VERITY_SPRING}
                          className="inline-flex shrink-0"
                        >
                          <Check className="w-4 h-4 text-white shrink-0" />
                        </motion.span>
                      )}
                    </div>
                    <p className="display mt-2 text-base font-semibold text-white">
                      {stage.title}
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-400">{stage.subtitle}</p>
                  </div>
                  <ul className="mt-4 pt-3 border-t border-white/10 space-y-1 text-[11px] text-zinc-300">
                    {stage.items.map((item) => (
                      <li key={item}>· {item}</li>
                    ))}
                  </ul>
                </motion.button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-white/15 bg-zinc-950 p-5 text-white overflow-hidden">
            <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 mb-1.5">
              <span className="text-white">{current.stage}</span>
              <span className="tnum">
                Stage {selectedIdx + 1} / {FLOW_STAGES.length}
              </span>
            </div>
            <AnimatePresence mode="wait">
              <motion.p
                key={current.id}
                initial={prefersReduced ? false : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -5 }}
                transition={{ duration: 0.2, ease: VERITY_EASE }}
                className="font-mono text-xs sm:text-sm text-zinc-200 leading-relaxed"
              >
                {current.traceOutput}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

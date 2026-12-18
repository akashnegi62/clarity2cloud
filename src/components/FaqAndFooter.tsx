import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Mail, Plus } from 'lucide-react';
import { FAQS, PageRoute } from '../data/verityData';
import {
  AnimatedText,
  BlackWaveBackdrop,
  Reveal,
  RollingButton,
  VERITY_EASE,
  VERITY_SPRING,
} from './MotionPrimitives';

interface FaqAndFooterProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReduced = useReducedMotion();

  return (
    <section id="faq" className="py-20 sm:py-28 bg-white text-black border-t border-black/10">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow text-zinc-500">Frequently Asked Questions</p>
            <AnimatedText
              as="h2"
              lines={[{ text: 'Everything you need to know about the Clarity2Cloud platform.' }]}
              className="display mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.08] text-black [text-wrap:balance]"
            />
          </Reveal>

          <div className="lg:col-span-7 divide-y divide-black/10 border-y border-black/10">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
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
                        <p className="pb-5 pr-8 text-base sm:text-[17px] leading-relaxed text-zinc-600">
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
  );
}

export function BottomCta({ onNavigate }: FaqAndFooterProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="py-20 sm:py-28 bg-black text-white border-t border-white/15 relative overflow-hidden">
      <BlackWaveBackdrop />
      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8 text-center">
        <Reveal>
          <p className="eyebrow text-zinc-400">Execution is decentralised. Control is centralised.</p>
          <AnimatedText
            as="h2"
            lines={[{ text: 'Ready to move beyond AI experimentation?' }]}
            className="display mx-auto mt-3 max-w-3xl text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.06] text-white [text-wrap:balance]"
          />
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-zinc-300 leading-relaxed">
            Get a tailored architecture brief — governance, context, and sovereign inference mapped
            to your environment.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <RollingButton
              variant="inverse"
              onClick={() => onNavigate('brief')}
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Request Architecture Brief
            </RollingButton>
            <motion.a
              href="mailto:support@clarity2cloud.com"
              whileHover={prefersReduced ? undefined : { y: -1.5, scale: 1.015 }}
              whileTap={prefersReduced ? undefined : { y: 0, scale: 0.975 }}
              transition={VERITY_SPRING}
              className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white hover:border-white/50 hover:bg-zinc-900 transition-colors min-h-[42px]"
            >
              <Mail className="w-4 h-4 text-white transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6" />
              Email support@clarity2cloud.com
            </motion.a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer({ onNavigate }: FaqAndFooterProps) {
  return (
    <footer className="relative overflow-hidden bg-black text-white py-14 sm:py-16 border-t border-white/15">
      <BlackWaveBackdrop />
      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          <div className="md:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center text-white cursor-pointer"
            >
              <span className="font-display text-lg font-semibold tracking-tight">
                Clarity2Cloud
              </span>
            </button>
            <p className="max-w-xs text-base leading-relaxed text-zinc-400">
              AI consulting, strategy and enterprise technology transformation.
            </p>
          </div>

          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8 text-sm">
            <div>
              <h3 className="font-display font-semibold text-white mb-4">Company</h3>
              <ul className="space-y-2.5 text-zinc-400">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('about')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    About
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('case-studies')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Case Studies
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('insight')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Insights
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('brief')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display font-semibold text-white mb-4">Services</h3>
              <ul className="space-y-2.5 text-zinc-400">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('services/sovereign-intelligence')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Sovereign Intelligence
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('services/elastic-infrastructure')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Elastic Infrastructure
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('services/defensive-ai')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Defensive AI
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('services/ai-first-devops')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    AI First DevOps
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display font-semibold text-white mb-4">Our Companies</h3>
              <ul className="space-y-2.5 text-zinc-400">
                <li>
                  <a
                    href="https://ritvam.ai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Ritvam
                  </a>
                </li>
                <li>
                  <a
                    href="https://gpumonk.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    GPUMonk
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display font-semibold text-white mb-4">Legal</h3>
              <ul className="space-y-2.5 text-zinc-400">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('privacy')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('terms')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Terms
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('refund')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Cookie Policy
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 text-xs text-zinc-500">
          <p>© 2026 Clarity2Cloud Technology Pvt Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

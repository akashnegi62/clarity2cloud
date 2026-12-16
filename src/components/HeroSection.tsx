import React, { useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PageRoute } from '../data/verityData';
import {
  AnimatedText,
  BlackWaveBackdrop,
  RollingButton,
  VERITY_EASE,
} from './MotionPrimitives';
import { HeroWebGLCanvas } from './HeroWebGLCanvas';

interface HeroSectionProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const HEADING_BOXES = [
  'Sovereign Intelligence',
  'Elastic Infrastructure',
  'Defensive AI',
  'AI First DevOps',
] as const;

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const pointerRef = useRef({
    x: 0,
    y: 0,
    active: false,
    pulseTime: 0,
    pulseX: 0,
    pulseY: 0,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    pointerRef.current.x = nx;
    pointerRef.current.y = ny;
    pointerRef.current.active = true;
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    pointerRef.current.pulseX = nx;
    pointerRef.current.pulseY = ny;
    pointerRef.current.pulseTime = performance.now();
  };

  const handleScrollToServices = () => {
    const servicesEl = document.getElementById('services');
    if (servicesEl) {
      servicesEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      onNavigate('home', 'services');
    }
  };

  return (
    <section
      ref={sectionRef}
      id="top"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      className="relative overflow-hidden bg-black text-white min-h-[100vh] flex flex-col justify-center pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      <BlackWaveBackdrop className="opacity-55" />
      <HeroWebGLCanvas pointerRef={pointerRef} />

      <div className="relative z-10 mx-auto max-w-[1200px] w-full px-5 sm:px-6 lg:px-8">
        {/* Hero Proposition - Centered */}
        <div className="mx-auto max-w-5xl text-center">
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: VERITY_EASE }}
            className="eyebrow !text-[15px] sm:!text-base text-white mb-5"
          >
            Clarity2Cloud Technology
          </motion.p>

          <AnimatedText
            as="h1"
            immediate
            delay={0.05}
            className="display text-[clamp(3.1rem,7.2vw,6.25rem)] font-semibold leading-[1.01] text-white [text-wrap:balance]"
            lines={[
              { text: 'Architect of the' },
              { text: 'AI-Driven Enterprise.', className: 'text-white' },
            ]}
          />

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 18, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.6, delay: 0.14, ease: VERITY_EASE }}
            className="mx-auto mt-7 max-w-3xl text-lg sm:text-[22px] leading-relaxed text-white"
          >
            We are the enterprise AI consulting firm — helping organizations plan, architect, and
            deliver AI that works in production.
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.22, ease: VERITY_EASE }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
          >
            <RollingButton
              variant="inverse"
              onClick={() => onNavigate('brief')}
              icon={<ArrowRight className="w-4 h-4" />}
              className="!text-[15px] sm:!text-base !px-6 !py-3 !min-h-[48px]"
            >
              Book a Consultation
            </RollingButton>
            <RollingButton
              variant="secondary-dark"
              onClick={() => onNavigate('home', 'services')}
              className="!text-[15px] sm:!text-base !px-6 !py-3 !min-h-[48px]"
            >
              Explore Services
            </RollingButton>
          </motion.div>
        </div>

        {/* Responsive horizontal row of four clickable heading capsules with staggered reveal */}
        <div className="mt-10 sm:mt-14 flex flex-wrap items-center justify-center gap-3 sm:gap-3.5">
          {HEADING_BOXES.map((title, idx) => (
            <motion.div
              key={title}
              initial={prefersReduced ? false : { opacity: 0, y: 18, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.48, delay: 0.3 + idx * 0.065, ease: VERITY_EASE }}
            >
              <RollingButton
                variant="secondary-dark"
                onClick={handleScrollToServices}
                className="!text-[15px] sm:!text-base !px-6 !py-3 !min-h-[48px]"
              >
                {title}
              </RollingButton>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

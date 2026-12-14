import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

export const VERITY_EASE = [0.16, 1, 0.3, 1] as const;

export const VERITY_SPRING = { type: 'spring', stiffness: 380, damping: 26 } as const;

export function Reveal({
  children,
  delay = 0,
  y = 20,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.55, delay, ease: VERITY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export interface AnimatedTextLine {
  text: string;
  className?: string;
}

const MOTION_TAGS = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  span: motion.span,
} as const;

/**
 * Word-by-word masked stagger reveal using Motion.
 * Observes the outer heading box with a bounding-rect fallback so headings never remain hidden.
 */
export function AnimatedText({
  lines,
  as = 'h2',
  className = '',
  delay = 0,
  immediate = false,
}: {
  lines: AnimatedTextLine[];
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const [hasAppeared, setHasAppeared] = useState(Boolean(immediate));

  useEffect(() => {
    if (immediate || inView) {
      setHasAppeared(true);
      return;
    }
    if (hasAppeared) return;

    const checkVisibility = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.height > 0 && rect.top <= window.innerHeight && rect.bottom >= 0) {
        setHasAppeared(true);
      }
    };

    checkVisibility();
    const timer = window.setTimeout(checkVisibility, 120);
    window.addEventListener('scroll', checkVisibility, { passive: true });
    window.addEventListener('resize', checkVisibility, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', checkVisibility);
      window.removeEventListener('resize', checkVisibility);
    };
  }, [hasAppeared, immediate, inView]);

  const shouldAnimateIn = Boolean(immediate || inView || hasAppeared);

  if (prefersReduced) {
    const StaticTag = as;
    return (
      <StaticTag className={className}>
        {lines.map((line, i) => (
          <React.Fragment key={i}>
            {i > 0 && <br />}
            <span className={line.className}>{line.text}</span>
          </React.Fragment>
        ))}
      </StaticTag>
    );
  }

  const MotionTag = MOTION_TAGS[as] as React.ElementType;
  let runningWordIndex = 0;

  return (
    <MotionTag ref={ref} className={className}>
      {lines.map((line, lineIdx) => {
        const words = line.text.trim().split(/\s+/);
        return (
          <React.Fragment key={lineIdx}>
            {lineIdx > 0 && <br />}
            <span className={line.className}>
              {words.map((word, wIdx) => {
                const idx = runningWordIndex++;
                const isLast = wIdx === words.length - 1;
                return (
                  <React.Fragment key={`${lineIdx}-${wIdx}`}>
                    <span className="inline-block overflow-hidden align-bottom pt-[0.06em] -mt-[0.06em] pb-[0.14em] -mb-[0.14em]">
                      <motion.span
                        className="inline-block"
                        initial={{ y: '100%', opacity: 0 }}
                        animate={
                          shouldAnimateIn
                            ? { y: '0%', opacity: 1 }
                            : { y: '100%', opacity: 0 }
                        }
                        transition={{
                          duration: 0.48,
                          delay: delay + idx * 0.028,
                          ease: VERITY_EASE,
                        }}
                      >
                        {word}
                      </motion.span>
                    </span>
                    {!isLast && ' '}
                  </React.Fragment>
                );
              })}
            </span>
          </React.Fragment>
        );
      })}
    </MotionTag>
  );
}

/**
 * Tactile spring-interactive card wrapper that lets child icons respond to hover.
 */
export function InteractiveCard({
  children,
  className = '',
  onClick,
  onMouseEnter,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  onMouseEnter?: () => void;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      whileHover={prefersReduced ? undefined : { y: -4 }}
      whileTap={prefersReduced ? undefined : { scale: 0.992, y: -1 }}
      transition={VERITY_SPRING}
      className={`group ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Motion-powered icon badge with spring tilt and hover reaction.
 */
export function AnimatedIconBadge({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      whileHover={prefersReduced ? undefined : { scale: 1.1, rotate: -6 }}
      whileTap={prefersReduced ? undefined : { scale: 0.94 }}
      transition={VERITY_SPRING}
      className={`transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:-rotate-3 ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * High-contrast Black & White rolling-label CTA button with tactile Motion spring.
 */
export function RollingButton({
  children,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
  icon,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'inverse' | 'secondary' | 'secondary-dark' | 'ghost';
  className?: string;
  type?: 'button' | 'submit';
  icon?: React.ReactNode;
}) {
  const prefersReduced = useReducedMotion();
  const baseStyles =
    'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium text-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500 min-h-[42px]';

  const variantStyles = {
    primary: 'bg-black text-white hover:bg-zinc-800 px-5 py-2.5',
    inverse: 'bg-white text-black hover:bg-zinc-200 px-5 py-2.5 font-semibold',
    secondary:
      'bg-white text-black border border-black/20 hover:border-black/50 hover:bg-zinc-100 px-5 py-2.5',
    'secondary-dark':
      'bg-black text-white border border-white/20 hover:border-white/50 hover:bg-zinc-900 px-5 py-2.5',
    ghost: 'text-zinc-600 hover:text-black px-3 py-2',
  }[variant];

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={prefersReduced ? undefined : { y: -1.5, scale: 1.015 }}
      whileTap={prefersReduced ? undefined : { y: 0, scale: 0.975 }}
      transition={VERITY_SPRING}
      className={`${baseStyles} ${variantStyles} ${className}`}
    >
      <span className="relative inline-flex flex-col h-[1.25em] overflow-hidden leading-[1.25em]">
        <span className="block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden="true"
          className="block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full"
        >
          {children}
        </span>
      </span>
      {icon && (
        <span className="transition-transform duration-200 group-hover:translate-x-1 shrink-0">
          {icon}
        </span>
      )}
    </motion.button>
  );
}

export function AnimatedCounter({
  value,
  decimals = 0,
  suffix = '',
  durationMs = 1300,
}: {
  value: number;
  decimals?: number;
  suffix?: string;
  durationMs?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setDisplay(value * eased);
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, durationMs, prefersReduced]);

  return (
    <span ref={ref} className="tnum">
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export function BlackWaveBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <img
        src="/assets/aistudio/download_26433d77.png"
        alt=""
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover object-center grayscale contrast-125 opacity-35 animate-hero-wave select-none"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/60 to-black" />
    </div>
  );
}

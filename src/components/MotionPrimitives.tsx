import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';

export const VERITY_EASE = [0.16, 1, 0.3, 1] as const;

export const VERITY_SPRING = { type: 'spring', stiffness: 380, damping: 26 } as const;

export function Reveal({
  children,
  delay = 0,
  y = 22,
  x = 0,
  scale = 0.985,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  scale?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y, x, scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.58, delay, ease: VERITY_EASE }}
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
                        className="inline-block will-change-transform"
                        initial={{ y: '115%', opacity: 0, filter: 'blur(4px)' }}
                        animate={
                          shouldAnimateIn
                            ? { y: '0%', opacity: 1, filter: 'blur(0px)' }
                            : { y: '115%', opacity: 0, filter: 'blur(4px)' }
                        }
                        transition={{
                          duration: 0.56,
                          delay: delay + idx * 0.036,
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
 * 3D Cursor Tilt & Specular Shine Interactive Card.
 * Tracks pointer position with spring-damped physics and casts a dynamic light shine.
 */
export function InteractiveCard({
  children,
  className = '',
  onClick,
  onMouseEnter,
  onMouseLeave,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}) {
  const prefersReduced = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Normalized cursor coordinates (-0.5 to 0.5)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth, weighted spring physics for 3D tilt
  const springConfig = { damping: 24, stiffness: 220, mass: 0.35 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);

    // Update cursor spotlight center CSS variables
    cardRef.current.style.setProperty('--cursor-x', `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty('--cursor-y', `${e.clientY - rect.top}px`);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    onMouseEnter?.();
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
    onMouseLeave?.();
  };

  return (
    <div style={{ perspective: 1200 }} className="w-full h-full flex flex-1">
      <motion.div
        ref={cardRef}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: prefersReduced ? 0 : rotateX,
          rotateY: prefersReduced ? 0 : rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={prefersReduced ? undefined : { y: -4, scale: 1.01 }}
        whileTap={prefersReduced ? undefined : { scale: 0.985 }}
        transition={VERITY_SPRING}
        className={`group relative overflow-hidden w-full ${className}`}
      >
        {/* Dynamic Specular Light Glare following cursor */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] transition-opacity duration-300 select-none mix-blend-overlay"
          style={{
            opacity: isHovered && !prefersReduced ? 1 : 0,
            background:
              'radial-gradient(420px circle at var(--cursor-x, 50%) var(--cursor-y, 50%), rgba(255, 255, 255, 0.5), transparent 75%)',
          }}
        />

        {/* Soft Radial Ambient Spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] transition-opacity duration-300 select-none"
          style={{
            opacity: isHovered && !prefersReduced ? 0.75 : 0,
            background:
              'radial-gradient(340px circle at var(--cursor-x, 50%) var(--cursor-y, 50%), rgba(255, 255, 255, 0.16), transparent 65%)',
          }}
        />

        {children}
      </motion.div>
    </div>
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
      whileHover={prefersReduced ? undefined : { y: -2, scale: 1.02 }}
      whileTap={prefersReduced ? undefined : { y: 0, scale: 0.965 }}
      transition={VERITY_SPRING}
      className={`${baseStyles} ${variantStyles} ${className}`}
    >
      {/* Subtle sheen highlight sweep on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />
      <span className="relative z-10 inline-flex flex-col h-[1.25em] overflow-hidden leading-[1.25em]">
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
        <span className="relative z-10 transition-transform duration-200 group-hover:translate-x-1 shrink-0">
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

export function BlackWaveBackdrop({ className: _className = '' }: { className?: string }) {
  return null;
}

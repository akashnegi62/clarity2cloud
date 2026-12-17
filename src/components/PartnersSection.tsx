import React, { useEffect, useMemo, useRef, useState } from 'react';
import Matter from 'matter-js';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Hand, RotateCw } from 'lucide-react';
import {
  PARTNER_CATEGORIES,
  PageRoute,
  PartnerCategoryId,
  TRUST_PARTNERS,
  TrustPartner,
} from '../data/verityData';
import { PartnerGlyph } from './PartnerGlyphs';
import { BottomCta } from './FaqAndFooter';
import {
  AnimatedIconBadge,
  AnimatedText,
  InteractiveCard,
  Reveal,
  RollingButton,
  VERITY_EASE,
  VERITY_SPRING,
} from './MotionPrimitives';

interface PartnersSectionProps {
  isStandalonePage?: boolean;
}

interface BrickLayout {
  partner: TrustPartner;
  w: number;
  h: number;
  x: number;
  y: number;
  angle: number;
}

export function PartnersSection({ isStandalonePage = false }: PartnersSectionProps) {
  const prefersReduced = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<PartnerCategoryId>('sovereign');
  const [selectedPartner, setSelectedPartner] = useState<TrustPartner | null>(null);
  const [dropVersion, setDropVersion] = useState(0);
  const [hasEnteredView, setHasEnteredView] = useState(isStandalonePage);

  const stageRef = useRef<HTMLDivElement>(null);
  const brickRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const pointerDownRef = useRef<{ x: number; y: number; id: string } | null>(null);
  const lastMoveRef = useRef<{ x: number; y: number; t: number } | null>(null);
  const engineDataRef = useRef<{
    bodies: { partner: TrustPartner; body: Matter.Body; w: number; h: number }[];
    mouseConstraint: Matter.MouseConstraint | null;
  }>({ bodies: [], mouseConstraint: null });

  const [stageWidth, setStageWidth] = useState(1120);

  const visiblePartners = useMemo(
    () => TRUST_PARTNERS.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  const currentCategoryObj = useMemo(
    () => PARTNER_CATEGORIES.find((c) => c.id === activeCategory) ?? PARTNER_CATEGORIES[0],
    [activeCategory]
  );

  // Measure physics container width responsively
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateSize = () => {
      const nextW = el.clientWidth;
      if (nextW > 0) {
        setStageWidth((prev) => (Math.abs(prev - nextW) > 8 ? nextW : prev));
      }
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Trigger initial gravity drop when section scrolls into view
  useEffect(() => {
    if (hasEnteredView) return;
    const el = stageRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEnteredView(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [hasEnteredView]);

  // Compute capsule geometry with larger typography and brand icon sizing
  const brickLayouts: BrickLayout[] = useMemo(() => {
    const compact = stageWidth < 640;
    const h = compact ? 48 : 58;
    const usableW = Math.max(260, stageWidth - 48);
    const cols = Math.max(2, Math.floor(usableW / (compact ? 156 : 210)));

    return visiblePartners.map((partner, idx) => {
      const w = compact
        ? Math.min(216, Math.max(132, Math.round(partner.name.length * 8.6 + 68)))
        : Math.min(272, Math.max(158, Math.round(partner.name.length * 10.2 + 86)));

      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const slotW = usableW / cols;
      const jitterX = (((idx * 37) % 29) - 14) * (compact ? 0.6 : 1.1);
      const x = Math.min(
        stageWidth - w / 2 - 14,
        Math.max(w / 2 + 14, 24 + slotW * (col + 0.5) + jitterX)
      );
      const y = -28 - row * (h + 22) - (col % 2) * 18;
      const angle = (((idx * 53) % 36) - 18) * 0.015;

      return { partner, w, h, x, y, angle };
    });
  }, [visiblePartners, stageWidth]);

  // Initialize & run Matter.js physics engine
  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl || !hasEnteredView) return;

    const width = stageEl.clientWidth || stageWidth;
    const height = stageEl.clientHeight || 320;

    if (prefersReduced) {
      brickLayouts.forEach(({ partner, w, h }, idx) => {
        const el = brickRefs.current[partner.id];
        if (!el) return;
        const cols = Math.max(2, Math.floor((width - 40) / 210));
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const x = 20 + col * ((width - 40) / cols);
        const y = height - 24 - (row + 1) * (h + 14);
        el.style.transform = `translate3d(${x}px, ${Math.max(16, y)}px, 0) rotate(0rad)`;
      });
      return;
    }

    const engine = Matter.Engine.create({
      gravity: { x: 0, y: 1.05, scale: 0.001 },
    });

    const wallThickness = 80;
    const floorOffset = 12;
    const floor = Matter.Bodies.rectangle(
      width / 2,
      height - floorOffset + wallThickness / 2,
      width + wallThickness * 2,
      wallThickness,
      { isStatic: true, friction: 0.75, restitution: 0.25 }
    );
    const leftWall = Matter.Bodies.rectangle(
      -wallThickness / 2,
      height / 2 - 600,
      wallThickness,
      height + 1600,
      { isStatic: true, friction: 0.3, restitution: 0.3 }
    );
    const rightWall = Matter.Bodies.rectangle(
      width + wallThickness / 2,
      height / 2 - 600,
      wallThickness,
      height + 1600,
      { isStatic: true, friction: 0.3, restitution: 0.3 }
    );

    const brickEntries = brickLayouts.map(({ partner, w, h, x, y, angle }) => {
      const body = Matter.Bodies.rectangle(x, y, w, h, {
        angle,
        chamfer: { radius: Math.floor(h / 2) },
        restitution: 0.32,
        friction: 0.45,
        frictionAir: 0.012,
        density: 0.0022,
      });
      return { partner, body, w, h };
    });

    Matter.World.add(engine.world, [
      floor,
      leftWall,
      rightWall,
      ...brickEntries.map((b) => b.body),
    ]);

    let ceilingAdded = false;
    const addCeiling = () => {
      if (ceilingAdded) return;
      ceilingAdded = true;
      const ceiling = Matter.Bodies.rectangle(
        width / 2,
        -wallThickness / 2,
        width + wallThickness * 2,
        wallThickness,
        { isStatic: true, restitution: 0.35 }
      );
      Matter.World.add(engine.world, ceiling);
    };

    const ceilingFallbackTimer = window.setTimeout(addCeiling, 2200);

    // Interactive mouse/pointer drag & throw
    const mouse = Matter.Mouse.create(stageEl);
    const mouseAny = mouse as unknown as { mousewheel?: EventListener };
    if (mouseAny.mousewheel) {
      stageEl.removeEventListener('wheel', mouseAny.mousewheel);
      stageEl.removeEventListener('DOMMouseScroll', mouseAny.mousewheel);
    }

    const mouseConstraint = Matter.MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: 0.22,
        damping: 0.12,
        render: { visible: false },
      },
    });
    Matter.World.add(engine.world, mouseConstraint);

    engineDataRef.current = {
      bodies: brickEntries,
      mouseConstraint,
    };

    const syncDom = () => {
      let allInside = true;
      for (let i = 0; i < brickEntries.length; i++) {
        const { partner, body, w, h } = brickEntries[i];
        if (!ceilingAdded && body.position.y < h / 2 + 4) {
          allInside = false;
        }
        const el = brickRefs.current[partner.id];
        if (!el) continue;
        const tx = body.position.x - w / 2;
        const ty = body.position.y - h / 2;
        el.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${body.angle}rad)`;
      }
      if (!ceilingAdded && allInside && brickEntries.length > 0) {
        addCeiling();
      }
    };

    Matter.Events.on(engine, 'afterUpdate', syncDom);
    syncDom();

    const runner = Matter.Runner.create();
    Matter.Runner.run(runner, engine);

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const isVisible = entries.some((entry) => entry.isIntersecting);
        runner.enabled = isVisible;
      },
      { threshold: 0.01 }
    );
    visibilityObserver.observe(stageEl);

    return () => {
      visibilityObserver.disconnect();
      window.clearTimeout(ceilingFallbackTimer);
      Matter.Events.off(engine, 'afterUpdate', syncDom);
      Matter.Runner.stop(runner);
      Matter.World.clear(engine.world, false);
      Matter.Engine.clear(engine);
      engineDataRef.current = { bodies: [], mouseConstraint: null };
    };
  }, [brickLayouts, hasEnteredView, dropVersion, prefersReduced, stageWidth]);

  // Subtle hover physics wake when cursor sweeps briskly across settled capsules
  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const { bodies, mouseConstraint } = engineDataRef.current;
    if (mouseConstraint?.body) return;

    const stageEl = stageRef.current;
    if (!stageEl) return;
    const rect = stageEl.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const now = performance.now();

    const prev = lastMoveRef.current;
    lastMoveRef.current = { x: px, y: py, t: now };
    if (!prev || now - prev.t > 120) return;

    const vx = px - prev.x;
    const vy = py - prev.y;
    const speed = Math.hypot(vx, vy);
    if (speed < 6) return;

    const clampForce = Math.min(0.02, speed * 0.0006);
    for (let i = 0; i < bodies.length; i++) {
      const { body } = bodies[i];
      const dx = body.position.x - px;
      const dy = body.position.y - py;
      const dist = Math.hypot(dx, dy);
      if (dist > 0 && dist < 90) {
        const falloff = (1 - dist / 90) * clampForce;
        Matter.Body.applyForce(body, body.position, {
          x: (dx / dist) * falloff,
          y: (dy / dist) * falloff - 0.002,
        });
      }
    }
  };

  const handleCategoryChange = (cat: PartnerCategoryId) => {
    setActiveCategory(cat);
    setSelectedPartner(null);
    setHasEnteredView(true);
    setDropVersion((v) => v + 1);
  };

  return (
    <section
      id="partners"
      className="py-20 sm:py-28 bg-black text-white border-t border-white/15"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        {/* Left-Aligned 12-Column Editorial Split Header matching Services & Insights */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-12 border-b border-white/15 text-left">
            <div className="lg:col-span-7">
              <p className="eyebrow text-white">Trust Layer</p>
              <AnimatedText
                as="h2"
                immediate={isStandalonePage}
                lines={[
                  { text: 'Technology &' },
                  { text: 'Ecosystem Partners.' },
                ]}
                className="display mt-3 text-3xl sm:text-4xl lg:text-[2.95rem] font-semibold leading-[1.06] text-white [text-wrap:balance]"
              />
            </div>

            <div className="lg:col-span-5 flex flex-col items-start gap-4">
              <p className="text-lg sm:text-[1.2rem] leading-relaxed text-zinc-300">
                A curated network of platforms across sovereign intelligence, elastic
                infrastructure, defensive AI, and AI-first DevOps. We partner with proven
                technology leaders to architect and deliver enterprise-grade AI outcomes.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Left-Aligned Category Tab Controls + Dynamic Category Description */}
        <div className="mt-10 flex flex-col items-start gap-4 text-left">
          <div
            role="tablist"
            aria-label="Partner Categories"
            className="flex flex-wrap items-center gap-2"
          >
            {PARTNER_CATEGORIES.map((cat, idx) => {
              const isActive = activeCategory === cat.id;
              return (
                <motion.button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.4, delay: idx * 0.05, ease: VERITY_EASE }}
                  whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-black font-semibold'
                      : 'bg-zinc-950 text-zinc-300 border border-white/15 hover:border-white/45 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId={isStandalonePage ? 'partner-tab-pill-page' : 'partner-tab-pill-home'}
                      transition={VERITY_SPRING}
                      className="absolute inset-0 rounded-full bg-white shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.p
              key={currentCategoryObj.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: VERITY_EASE }}
              className="text-base sm:text-[17px] leading-relaxed text-zinc-300 max-w-2xl"
            >
              {currentCategoryObj.description}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {/* Bounded Boxed Interactive Matter.js Physics Capsule Stage */}
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8 mt-8">
        {/* Top Stage Readout & Drop Control */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3 px-1">
          <div className="flex items-center gap-2 text-sm sm:text-[15px] text-zinc-300 min-h-[24px]">
            {selectedPartner ? (
              <div className="inline-flex items-center gap-2 text-white">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-white">
                  <PartnerGlyph id={selectedPartner.id} className="w-4 h-4 shrink-0" />
                </span>
                <span className="font-semibold">{selectedPartner.name}</span>
                <span aria-hidden="true" className="text-zinc-500">
                  —
                </span>
                <span className="text-zinc-300">{selectedPartner.role}</span>
              </div>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-zinc-400">
                <Hand className="w-3.5 h-3.5" />
                <span>Grab, drag, or toss any platform capsule to explore our partner stack</span>
              </span>
            )}
          </div>

          <motion.button
            type="button"
            whileHover={prefersReduced ? undefined : { scale: 1.03, y: -1 }}
            whileTap={prefersReduced ? undefined : { scale: 0.95 }}
            transition={VERITY_SPRING}
            onClick={() => setDropVersion((v) => v + 1)}
            className="group inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-zinc-950 px-3.5 py-1.5 text-xs font-medium text-white hover:border-white/50 hover:bg-zinc-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCw className="w-3 h-3 transition-transform duration-300 group-hover:rotate-180" />
            <span>Drop capsules</span>
          </motion.button>
        </div>

        {/* Boxed Physics Sandbox Arena matching outer black background */}
        <div
          ref={stageRef}
          onPointerMove={handleStagePointerMove}
          className="relative h-[290px] sm:h-[250px] w-full overflow-hidden rounded-3xl border-0 bg-black select-none cursor-grab active:cursor-grabbing"
        >
          {brickLayouts.map(({ partner, w, h }) => {
            const isSelected = selectedPartner?.id === partner.id;
            return (
              <div
                key={`${activeCategory}-${dropVersion}-${partner.id}`}
                ref={(el) => {
                  brickRefs.current[partner.id] = el;
                }}
                style={{
                  width: `${w}px`,
                  height: `${h}px`,
                  transform: 'translate3d(-9999px, -9999px, 0)',
                  willChange: 'transform',
                }}
                onPointerDown={(e) => {
                  pointerDownRef.current = {
                    x: e.clientX,
                    y: e.clientY,
                    id: partner.id,
                  };
                }}
                onPointerUp={(e) => {
                  const down = pointerDownRef.current;
                  if (
                    down &&
                    down.id === partner.id &&
                    Math.hypot(e.clientX - down.x, e.clientY - down.y) < 8
                  ) {
                    setSelectedPartner(partner);
                  }
                }}
                className={`absolute top-0 left-0 flex items-center justify-center gap-3 rounded-full bg-white px-5 border transition-shadow ${
                  isSelected
                    ? 'border-white ring-2 ring-white/50 shadow-[0_14px_32px_-6px_rgba(255,255,255,0.28)]'
                    : 'border-white/90 shadow-[0_10px_24px_-6px_rgba(255,255,255,0.14)] hover:border-white'
                }`}
              >
                <PartnerGlyph id={partner.id} className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
                <span className="font-display text-sm sm:text-base font-medium text-black whitespace-nowrap tracking-tight">
                  {partner.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface PartnersPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const PARTNER_HERO_SPECS = [
  { num: '01', label: 'Sovereign Models & Governed Data' },
  { num: '02', label: 'Hyperscale & On-Prem GPU Compute' },
  { num: '03', label: 'Zero-Trust Security & AIOps' },
];

export function PartnersPage({ onNavigate }: PartnersPageProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    document.title = 'Partners & Ecosystem | Clarity2Cloud Technology';
  }, []);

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
            src="/src/assets/images/partners_hero_1797509306073.jpg"
            alt="Monochrome architectural titanium and fluted smoked glass bridge gallery"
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
              Ecosystem &amp; Trust · Partners
            </motion.p>

            <AnimatedText
              as="h1"
              immediate
              delay={0.05}
              lines={[
                { text: 'Enterprise AI Built on' },
                { text: 'Proven Technology Partners' },
              ]}
              className="display text-[clamp(2.35rem,5.2vw,4.35rem)] font-semibold leading-[1.03] text-white [text-wrap:balance]"
            />

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: VERITY_EASE }}
              className="mt-6 max-w-2xl text-lg sm:text-[21px] font-medium leading-snug text-zinc-100 [text-wrap:balance]"
            >
              A curated network of foundational models, sovereign compute, zero-trust security,
              and enterprise observability leaders.
            </motion.p>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: VERITY_EASE }}
              className="mt-3.5 max-w-xl text-base sm:text-[17px] leading-relaxed text-zinc-300"
            >
              We integrate validated best-in-class platforms across every layer of your stack so
              regulated workloads run reliably without vendor lock-in.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: VERITY_EASE }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <RollingButton
                variant="inverse"
                onClick={() => onNavigate('brief')}
                icon={<ArrowRight className="w-4 h-4" />}
                className="!text-[15px] sm:!text-base !px-6 !py-3 !min-h-[48px] whitespace-nowrap shrink-0"
              >
                Scope Partner Stack
              </RollingButton>
            </motion.div>
          </div>
        </div>

        {/* Bottom Architectural Anchor Strip */}
        <div className="relative z-10 mx-auto max-w-[1200px] w-full px-5 sm:px-6 lg:px-8 pt-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 pt-6 border-t border-white/15 text-left">
            {PARTNER_HERO_SPECS.map((spec) => (
              <div key={spec.num} className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-zinc-400 tnum">{spec.num}</span>
                <span className="text-sm font-medium text-zinc-200">{spec.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PartnersSection isStandalonePage />

      {/* Complete Partner Ecosystem Directory */}
      <section className="py-20 sm:py-24 bg-white text-black border-t border-black/10">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-black/10 text-left">
              <div className="max-w-2xl">
                <p className="eyebrow text-black">Ecosystem Directory</p>
                <AnimatedText
                  as="h2"
                  lines={[{ text: 'Verified across every layer of enterprise AI.' }]}
                  className="display mt-2 text-2xl sm:text-3xl lg:text-4xl font-semibold text-black"
                />
                <p className="mt-3 text-base sm:text-lg text-zinc-700 leading-relaxed">
                  Explore how Clarity2Cloud integrates foundation models, sovereign GPU clusters,
                  zero-trust security controls, and enterprise observability into production.
                </p>
              </div>
              <RollingButton
                variant="primary"
                onClick={() => onNavigate('brief')}
                icon={<ArrowRight className="w-4 h-4" />}
              >
                Scope Partner Stack
              </RollingButton>
            </div>
          </Reveal>

          <div className="mt-14 space-y-14">
            {PARTNER_CATEGORIES.map((category, catIdx) => {
              const partners = TRUST_PARTNERS.filter((p) => p.category === category.id);
              return (
                <div key={category.id}>
                  <Reveal delay={catIdx * 0.04}>
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
                      <AnimatedText
                        as="h3"
                        lines={[{ text: category.label }]}
                        className="display text-xl sm:text-2xl font-semibold text-black"
                      />
                      <p className="text-base text-zinc-600 max-w-xl leading-relaxed">
                        {category.description}
                      </p>
                    </div>
                  </Reveal>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {partners.map((partner, idx) => (
                      <Reveal key={partner.id} delay={idx * 0.04} className="flex">
                        <InteractiveCard className="w-full rounded-2xl border border-black/12 bg-zinc-50/70 p-6 hover:border-black/35 hover:bg-white transition-colors flex flex-col justify-between text-left">
                          <div>
                            <div className="flex items-center justify-between gap-3">
                              <div className="inline-flex items-center gap-3">
                                <AnimatedIconBadge className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-black/10 bg-white">
                                  <PartnerGlyph id={partner.id} className="w-5 h-5" />
                                </AnimatedIconBadge>
                                <h4 className="font-display text-lg font-semibold text-black">
                                  {partner.name}
                                </h4>
                              </div>
                              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 font-medium">
                                Verified
                              </span>
                            </div>
                            <p className="mt-4 text-base leading-relaxed text-zinc-700">
                              {partner.role}
                            </p>
                          </div>
                        </InteractiveCard>
                      </Reveal>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <BottomCta onNavigate={onNavigate} />
    </div>
  );
}

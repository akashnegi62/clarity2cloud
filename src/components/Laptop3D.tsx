import React from 'react';
import { motion, MotionValue, useMotionValue, useTransform } from 'motion/react';

const LAPTOP_W = 880;
const LAPTOP_H = 560;
const BASE_DEPTH = 520;
const BASE_THICKNESS = 11;
const LID_THICKNESS = 6;
const KEY_ROWS = [14, 14, 14, 13, 12, 9];

interface Laptop3DProps {
  open: MotionValue<number> | number;
  rx: MotionValue<number> | number;
  ry: MotionValue<number> | number;
  children: React.ReactNode;
  className?: string;
}

export function Laptop3D({ open, rx, ry, children, className = '' }: Laptop3DProps) {
  const fallbackOpen = useMotionValue(typeof open === 'number' ? open : 1);
  const fallbackRx = useMotionValue(typeof rx === 'number' ? rx : 10);
  const fallbackRy = useMotionValue(typeof ry === 'number' ? ry : 0);

  const openVal = typeof open === 'number' ? fallbackOpen : open;
  const rxVal = typeof rx === 'number' ? fallbackRx : rx;
  const ryVal = typeof ry === 'number' ? fallbackRy : ry;

  // Keep fallback synced if numeric prop updates
  React.useEffect(() => {
    if (typeof open === 'number') fallbackOpen.set(open);
  }, [open, fallbackOpen]);
  React.useEffect(() => {
    if (typeof rx === 'number') fallbackRx.set(rx);
  }, [rx, fallbackRx]);
  React.useEffect(() => {
    if (typeof ry === 'number') fallbackRy.set(ry);
  }, [ry, fallbackRy]);

  const lidAngle = useTransform(openVal, [0, 1], [-90, 12]);
  const screenOpacity = useTransform(openVal, [0.45, 0.9], [0, 1]);
  const shadowOpacity = useTransform(openVal, [0, 1], [0.3, 0.2]);

  return (
    <div
      className={`[perspective:2400px] select-none ${className}`}
      style={{ width: LAPTOP_W, height: LAPTOP_H }}
    >
      <motion.div
        style={{
          rotateX: rxVal,
          rotateY: ryVal,
          transformStyle: 'preserve-3d',
          width: LAPTOP_W,
          height: LAPTOP_H,
          transformOrigin: '50% 100%',
        }}
        className="relative"
      >
        {/* Grounded contact shadow */}
        <motion.div
          aria-hidden="true"
          style={{
            opacity: shadowOpacity,
            transform: `rotateX(90deg) translateZ(${-BASE_THICKNESS - 4}px)`,
            transformOrigin: 'top',
            top: LAPTOP_H,
            height: BASE_DEPTH,
          }}
          className="absolute inset-x-[-6%] rounded-[50%] bg-black blur-[42px]"
        />

        {/* Layered aluminum slab edges for base thickness */}
        {Array.from({ length: BASE_THICKNESS }, (_, i) => (
          <div
            key={i}
            aria-hidden="true"
            style={{
              transform: `rotateX(90deg) translateZ(${-i - 1}px)`,
              transformOrigin: 'top',
              top: LAPTOP_H,
              height: BASE_DEPTH,
              background:
                i === BASE_THICKNESS - 1
                  ? 'var(--alu-3)'
                  : 'linear-gradient(90deg, var(--alu-3), var(--alu-2) 10%, var(--alu-2) 90%, var(--alu-3))',
            }}
            className="absolute inset-x-0 rounded-b-[26px] rounded-t-[8px]"
          />
        ))}

        {/* Keyboard & Trackpad Deck */}
        <div
          aria-hidden="true"
          style={{
            transform: 'rotateX(90deg)',
            transformOrigin: 'top',
            top: LAPTOP_H,
            height: BASE_DEPTH,
          }}
          className="alu absolute inset-x-0 overflow-hidden rounded-b-[26px] rounded-t-[8px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]"
        >
          <div className="absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-black/25 to-transparent" />
          {/* Dark recessed keyboard */}
          <div className="absolute inset-x-[7%] top-[7%] grid h-[44%] grid-rows-6 gap-[5px] rounded-[10px] bg-[#16171a] p-[8px] shadow-[inset_0_2px_6px_rgba(0,0,0,0.6)]">
            {KEY_ROWS.map((count, rowIdx) => (
              <div key={rowIdx} className="flex gap-[5px]">
                {Array.from({ length: count }, (_, keyIdx) => (
                  <span
                    key={keyIdx}
                    className="flex-1 rounded-[4px] bg-[#232428] shadow-[inset_0_-1px_0_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.06)]"
                    style={{
                      flexGrow:
                        rowIdx === 5 && keyIdx === 4
                          ? 6
                          : (rowIdx === 3 && (keyIdx === 0 || keyIdx === count - 1)) ||
                              (rowIdx === 4 && (keyIdx === 0 || keyIdx === count - 1))
                            ? 1.8
                            : 1,
                    }}
                  />
                ))}
              </div>
            ))}
          </div>
          {/* Trackpad */}
          <div className="absolute left-1/2 top-[56%] h-[34%] w-[40%] -translate-x-1/2 rounded-[14px] bg-[linear-gradient(180deg,#e9ebee,#cfd2d7)] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.8)]" />
          {/* Front thumb notch */}
          <div className="absolute bottom-0 left-1/2 h-[6px] w-[16%] -translate-x-1/2 rounded-t-[6px] bg-black/15" />
        </div>

        {/* Hinged Lid + Display Screen */}
        <motion.div
          style={{
            rotateX: lidAngle,
            transformOrigin: '50% 100%',
            transformStyle: 'preserve-3d',
          }}
          className="absolute inset-0"
        >
          {/* Aluminum lid thickness layers */}
          {Array.from({ length: LID_THICKNESS }, (_, i) => (
            <div
              key={i}
              aria-hidden="true"
              style={{
                transform: `translateZ(${-i - 1}px)`,
                background:
                  'linear-gradient(90deg, var(--alu-3), var(--alu-2) 8%, var(--alu-2) 92%, var(--alu-3))',
              }}
              className="absolute inset-0 rounded-[22px]"
            />
          ))}

          {/* Back of aluminum lid (visible when closing) */}
          <div
            aria-hidden="true"
            style={{
              transform: `translateZ(${-LID_THICKNESS - 1}px) rotateY(180deg)`,
              backfaceVisibility: 'hidden',
            }}
            className="alu absolute inset-0 grid place-items-center rounded-[22px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]"
          >
            <svg width="68" height="68" viewBox="0 0 32 32" className="opacity-55">
              <rect
                x="4"
                y="4"
                width="24"
                height="24"
                rx="6"
                fill="none"
                stroke="#6b6862"
                strokeWidth="1.4"
              />
              <path d="M9 11h14M13 11v10M19 11v10M13 16h6" stroke="#6b6862" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </div>

          {/* Front glossy bezel & live screen */}
          <div
            style={{ backfaceVisibility: 'hidden' }}
            className="absolute inset-0 rounded-[22px] bg-[#0a0b0d] p-[14px] pb-[26px] shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.08)]"
          >
            {/* Camera dot */}
            <div className="absolute left-1/2 top-[6px] size-[5px] -translate-x-1/2 rounded-full bg-[#1e2024]" />
            {/* Screen viewport */}
            <div className="relative size-full overflow-hidden rounded-[8px] bg-[#0d0f12]">
              <motion.div style={{ opacity: screenOpacity }} className="size-full">
                {children}
              </motion.div>
              {/* Subtle glass glare */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_35%,rgba(255,255,255,0.06)_48%,transparent_62%)]"
              />
            </div>
            {/* Bottom bezel wordmark */}
            <div className="absolute bottom-[6px] left-1/2 -translate-x-1/2 text-[9px] font-mono tracking-[0.18em] text-zinc-500 uppercase">
              Clarity2Cloud
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

/**
 * Scales the 880x560 3D Laptop proportionally across mobile, tablet, and desktop.
 */
export function ResponsiveLaptopFrame({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative mx-auto flex justify-center overflow-visible h-[245px] sm:h-[385px] md:h-[490px] lg:h-[580px] ${className}`}
    >
      <div className="origin-top scale-[0.38] sm:scale-[0.62] md:scale-[0.8] lg:scale-[0.96] xl:scale-100">
        {children}
      </div>
    </div>
  );
}

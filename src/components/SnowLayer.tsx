'use client';

import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SnowLayerProps {
  dict: {
    hint: string;
    reset: string;
  };
}

interface FrostPuff {
  id: number;
  x: number;
  y: number;
  size: number;
}

export function SnowLayer({ dict }: SnowLayerProps) {
  const [ball, setBall] = useState<{ x: number; size: number; active: boolean; roll: number }>({
    x: 0,
    size: 20,
    active: false,
    roll: 0,
  });
  const [puffs, setPuffs] = useState<FrostPuff[]>([]);
  const lastXRef = useRef<number | null>(null);
  const puffIdRef = useRef(0);
  const stripRef = useRef<HTMLDivElement>(null);

  const spawnPuff = useCallback((clientX: number, rect: DOMRect) => {
    const id = ++puffIdRef.current;
    const x = clientX - rect.left;
    const y = 12 + Math.random() * 14;
    const size = 4 + Math.random() * 6;
    setPuffs((prev) => [...prev.slice(-10), { id, x, y, size }]);
    window.setTimeout(() => {
      setPuffs((prev) => prev.filter((p) => p.id !== id));
    }, 550);
  }, []);

  const updateBall = useCallback(
    (clientX: number, bump = false) => {
      const strip = stripRef.current;
      if (!strip) return;
      const rect = strip.getBoundingClientRect();
      const clampedX = Math.max(24, Math.min(rect.width - 24, clientX - rect.left));
      const delta = lastXRef.current !== null ? clampedX - lastXRef.current : 0;
      lastXRef.current = clampedX;

      setBall((prev) => ({
        x: clampedX,
        active: true,
        size: Math.min(44, prev.active ? prev.size + (bump ? 5 : Math.abs(delta) * 0.08) : 22),
        roll: prev.roll + delta * 1.4,
      }));

      if (Math.abs(delta) > 7 || bump) {
        spawnPuff(clientX, rect);
      }
    },
    [spawnPuff]
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' || e.buttons > 0) {
      updateBall(e.clientX, false);
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    updateBall(e.clientX, true);
  };

  const resetSnowball = (e: React.MouseEvent) => {
    e.stopPropagation();
    lastXRef.current = null;
    setBall({ x: 0, size: 20, active: false, roll: 0 });
    setPuffs([]);
  };

  return (
    <div
      className="group/snow fixed bottom-0 left-0 right-0 z-40 pointer-events-none select-none"
      aria-label="Interactive snow layer"
    >
      {/* Interactive Snowball Reset Pill */}
      <AnimatePresence>
        {ball.active && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.2 }}
            onClick={resetSnowball}
            className="pointer-events-auto absolute bottom-12 left-4 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider text-accent-bright bg-bg-secondary/90 border border-border-strong backdrop-blur-md hover:border-accent/60 transition-colors shadow-lg"
          >
            {dict.reset} ×
          </motion.button>
        )}
      </AnimatePresence>

      {/* Subtle hover-only hint pill so it never overlaps page text */}
      {!ball.active && (
        <span className="hidden md:inline-block opacity-0 group-hover/snow:opacity-100 transition-opacity duration-200 pointer-events-none absolute bottom-12 left-4 px-2.5 py-1 rounded-full bg-bg-secondary/90 border border-border-subtle backdrop-blur-md text-[10px] font-mono text-text-secondary tracking-wide shadow-lg">
          {dict.hint}
        </span>
      )}

      {/* Snowdrift Strip (ONLY thin bottom band accepts pointer events) */}
      <div
        ref={stripRef}
        onPointerMove={handlePointerMove}
        onClick={handleClick}
        title={dict.hint}
        className="pointer-events-auto relative h-11 sm:h-12 w-full cursor-pointer overflow-visible animate-snow-settle"
      >
        {/* Multi-layer irregular winter snowdrift SVG */}
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute bottom-0 left-0 w-full h-11 sm:h-12"
        >
          <defs>
            <linearGradient id="snowBack" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#94b9d8" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#0f1726" stopOpacity="0.88" />
            </linearGradient>
            <linearGradient id="snowMid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0.46" />
              <stop offset="55%" stopColor="#475d78" stopOpacity="0.62" />
              <stop offset="100%" stopColor="#0b1220" stopOpacity="0.96" />
            </linearGradient>
            <linearGradient id="snowFront" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e2effa" stopOpacity="0.72" />
              <stop offset="35%" stopColor="#94adc7" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#060a12" stopOpacity="0.98" />
            </linearGradient>
          </defs>

          {/* Back distant drift */}
          <path
            d="M0,42 C110,20 210,38 330,28 C460,16 560,34 710,24 C860,14 960,36 1110,26 C1250,16 1350,30 1440,22 L1440,72 L0,72 Z"
            fill="url(#snowBack)"
          />
          {/* Mid layered drift */}
          <path
            d="M0,48 C140,30 260,52 410,38 C560,24 680,46 840,36 C1000,26 1140,48 1290,34 C1360,28 1410,36 1440,38 L1440,72 L0,72 Z"
            fill="url(#snowMid)"
          />
          {/* Front icy highlight contour */}
          <path
            d="M0,56 C90,42 180,58 290,48 C420,36 530,58 680,46 C820,34 940,56 1090,44 C1220,34 1340,54 1440,46 L1440,72 L0,72 Z"
            fill="url(#snowFront)"
          />
        </svg>

        {/* Gathering Frost Puffs */}
        {puffs.map((p) => (
          <motion.span
            key={p.id}
            initial={{ opacity: 0.7, scale: 0.6, y: 0 }}
            animate={{ opacity: 0, scale: 1.7, y: -12 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            style={{
              left: p.x,
              bottom: p.y,
              width: p.size,
              height: p.size,
            }}
            className="pointer-events-none absolute -translate-x-1/2 rounded-full bg-sky-100/80 blur-[1px]"
          />
        ))}

        {/* Interactive Rolling Snowball */}
        <AnimatePresence>
          {ball.active && (
            <motion.div
              initial={{ scale: 0.3, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.2, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              style={{
                left: ball.x,
                width: ball.size,
                height: ball.size,
                bottom: 10,
                transform: `translateX(-50%) rotate(${ball.roll}deg)`,
                background:
                  'radial-gradient(circle at 32% 28%, #ffffff 0%, #dceefa 42%, #8fb0cc 78%, #3c546e 100%)',
                boxShadow:
                  '0 6px 18px rgba(0, 0, 0, 0.55), 0 0 14px rgba(186, 230, 253, 0.35), inset -3px -4px 8px rgba(15, 23, 42, 0.35)',
              }}
              className="pointer-events-none absolute rounded-full border border-white/50"
            >
              {/* Subtle frost texture dots */}
              <span className="absolute top-[22%] left-[26%] w-[16%] h-[16%] rounded-full bg-white/80 blur-[0.5px]" />
              <span className="absolute bottom-[28%] right-[26%] w-[14%] h-[14%] rounded-full bg-sky-900/20" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

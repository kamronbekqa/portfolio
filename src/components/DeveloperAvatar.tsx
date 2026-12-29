'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteConfig } from '@/config/site';
import { TechIcon } from './TechIcon';

interface AvatarModalDict {
  close: string;
  role: string;
  intro: string;
  tech_title: string;
  interests_title: string;
  goals_title: string;
  telegram_cta: string;
  github_cta: string;
}

interface DeveloperAvatarProps {
  size?: 'sm' | 'lg';
  ctaLabel?: string;
  modalDict?: AvatarModalDict;
  interests?: string[];
  goals?: string[];
  interactive?: boolean;
}

function SantaAvatarSVG({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Kamronbek Qayumov illustrated developer avatar with Santa hat"
    >
      <defs>
        <radialGradient id="avatarBg" cx="50%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#1B2E4B" />
          <stop offset="100%" stopColor="#09101D" />
        </radialGradient>
        <linearGradient id="santaRed" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D64550" />
          <stop offset="65%" stopColor="#A62934" />
          <stop offset="100%" stopColor="#721821" />
        </linearGradient>
        <linearGradient id="hoodieGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1E2C42" />
          <stop offset="100%" stopColor="#0F1726" />
        </linearGradient>
        <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F0CDB0" />
          <stop offset="100%" stopColor="#D7AB8B" />
        </linearGradient>
        <linearGradient id="furGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
      </defs>

      {/* Circular arctic backdrop */}
      <circle cx="90" cy="90" r="88" fill="url(#avatarBg)" />
      <circle cx="90" cy="90" r="86.5" stroke="#7DD3FC" strokeOpacity="0.28" strokeWidth="2" />

      {/* Subtle ambient winter stars */}
      <circle cx="34" cy="48" r="2" fill="#BAE6FD" fillOpacity="0.55" />
      <circle cx="148" cy="40" r="1.6" fill="#E2E8F0" fillOpacity="0.6" />
      <circle cx="152" cy="112" r="2" fill="#7DD3FC" fillOpacity="0.35" />
      <circle cx="28" cy="118" r="1.4" fill="#CBD5E1" fillOpacity="0.4" />

      {/* Shoulders / Minimal dark developer hoodie */}
      <path
        d="M28 168C32 136 55 123 90 123C125 123 148 136 152 168C136 175 114 178 90 178C66 178 44 175 28 168Z"
        fill="url(#hoodieGrad)"
        stroke="#7DD3FC"
        strokeOpacity="0.18"
        strokeWidth="1.2"
      />
      {/* Hoodie collar V */}
      <path d="M68 127L90 144L112 127" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M78 136L78 158M102 136L102 158" stroke="#7DD3FC" strokeOpacity="0.4" strokeWidth="1.8" strokeLinecap="round" />
      {/* Tiny code badge on chest */}
      <rect x="108" y="146" width="18" height="12" rx="3" fill="#0B1220" stroke="#7DD3FC" strokeOpacity="0.45" strokeWidth="1" />
      <path d="M113 150l-2 2 2 2M121 150l2 2-2 2" stroke="#7DD3FC" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Neck */}
      <rect x="78" y="109" width="24" height="20" rx="10" fill="#CFA282" />

      {/* Ears */}
      <ellipse cx="53" cy="87" rx="7" ry="10" fill="#DDAFA0" />
      <ellipse cx="127" cy="87" rx="7" ry="10" fill="#DDAFA0" />

      {/* Face */}
      <path
        d="M55 76C55 57 69 48 90 48C111 48 125 57 125 76V90C125 109 111 122 90 122C69 122 55 109 55 90V76Z"
        fill="url(#skinGrad)"
      />

      {/* Side dark hair tucked naturally under Santa hat */}
      <path d="M54 78C54 68 58 63 63 62L62 84C58 84 55 82 54 78Z" fill="#18202C" />
      <path d="M126 78C126 68 122 63 117 62L118 84C122 84 125 82 126 78Z" fill="#18202C" />

      {/* Eyebrows */}
      <path d="M68 78C72 75 78 75 82 77.5" stroke="#243044" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M98 77.5C102 75 108 75 112 78" stroke="#243044" strokeWidth="2.6" strokeLinecap="round" />

      {/* Stylish thin-frame developer glasses */}
      <rect x="65" y="81" width="21" height="14" rx="5" fill="#0B1220" fillOpacity="0.12" stroke="#1E293B" strokeWidth="2.2" />
      <rect x="94" y="81" width="21" height="14" rx="5" fill="#0B1220" fillOpacity="0.12" stroke="#1E293B" strokeWidth="2.2" />
      <path d="M86 87.5H94" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M69 84.5L74 84.5" stroke="#BAE6FD" strokeOpacity="0.55" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M98 84.5L103 84.5" stroke="#BAE6FD" strokeOpacity="0.55" strokeWidth="1.4" strokeLinecap="round" />

      {/* Eyes */}
      <circle cx="75.5" cy="88" r="2.7" fill="#0F172A" />
      <circle cx="104.5" cy="88" r="2.7" fill="#0F172A" />
      <circle cx="76.4" cy="87" r="0.9" fill="#FFFFFF" />
      <circle cx="105.4" cy="87" r="0.9" fill="#FFFFFF" />

      {/* Nose */}
      <path d="M90 90V98C90 99.5 88.5 100.5 87 100.5" stroke="#B68567" strokeWidth="1.9" strokeLinecap="round" />

      {/* Warm subtle smile */}
      <path d="M80 107.5C84.5 111.5 95.5 111.5 100 107.5" stroke="#8C5840" strokeWidth="2.2" strokeLinecap="round" />

      {/* Naturally Integrated Santa Hat */}
      {/* Back droopy tail curving gracefully past right side of head */}
      <path
        d="M55 61C60 34 79 20 103 24C124 27 137 41 141 59C135 61 129 63 125 65C119 52 108 46 92 46C74 46 62 52 55 61Z"
        fill="url(#santaRed)"
      />
      {/* Highlight fold on hat */}
      <path
        d="M68 44C78 30 96 26 113 31"
        stroke="#F47A82"
        strokeOpacity="0.4"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Draped side tip toward pom-pom */}
      <path
        d="M124 39C137 43 147 56 146 72C139 70 133 66 128 59"
        fill="#8E222B"
      />
      {/* Curved plush fur brim hugging the forehead */}
      <path
        d="M49 63C49 56 56 52 65 52C74 50 82 49 90 49C98 49 107 50 116 52C125 52 131 56 131 63C131 68 125 71 117 69C109 67 100 66 90 66C80 66 71 67 63 69C55 71 49 68 49 63Z"
        fill="url(#furGrad)"
        stroke="#E2E8F0"
        strokeWidth="1"
      />
      {/* Hanging soft pom-pom */}
      <circle cx="145" cy="74" r="9.5" fill="url(#furGrad)" stroke="#CBD5E1" strokeWidth="1" />
      <circle cx="142.5" cy="71" r="2.5" fill="#FFFFFF" fillOpacity="0.85" />
    </svg>
  );
}

const MODAL_TECH = ['React', 'Next.js', 'TypeScript', 'Node.js', 'Django', 'PostgreSQL', 'Prisma ORM', 'Tailwind CSS'];

export function DeveloperAvatar({
  size = 'lg',
  ctaLabel,
  modalDict,
  interests = [],
  goals = [],
  interactive = true,
}: DeveloperAvatarProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  const avatarSizeClass = size === 'sm' ? 'w-20 h-20 sm:w-24 sm:h-24' : 'w-44 h-44 sm:w-56 sm:h-56';

  if (!interactive || !modalDict) {
    return (
      <div className={`relative ${avatarSizeClass} rounded-full p-1 bg-gradient-to-tr from-accent/40 via-white/10 to-accent-silver/30`}>
        <SantaAvatarSVG className="w-full h-full rounded-full" />
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col items-center">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label={ctaLabel || siteConfig.name}
          className="group relative rounded-full p-1.5 bg-gradient-to-tr from-accent/45 via-white/10 to-accent-silver/35 hover:from-accent/80 hover:to-white/40 transition-all duration-300 shadow-[0_20px_50px_-15px_rgba(56,189,248,0.3)] focus:outline-none focus:ring-2 focus:ring-accent"
        >
          <span className="block rounded-full overflow-hidden transition-transform duration-500 group-hover:scale-[1.03]">
            <SantaAvatarSVG className={`${avatarSizeClass} rounded-full`} />
          </span>
          {/* Subtle interactive indicator dot */}
          <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-[#0B1220]/95 border border-accent/45 text-[10px] font-mono text-accent-bright shadow-lg flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-subtle" />
            <span>BEK</span>
          </span>
        </button>

        {ctaLabel && (
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="mt-4 text-xs font-mono text-accent hover:text-accent-bright transition-colors flex items-center gap-1.5"
          >
            <span>{ctaLabel}</span>
            <span>↗</span>
          </button>
        )}
      </div>

      {/* Interactive Profile Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-[#03060C]/80 backdrop-blur-md"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={siteConfig.name}
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-xl max-h-[88svh] overflow-y-auto rounded-3xl bg-[#0B1220] border border-border-strong shadow-[0_32px_90px_-20px_rgba(0,0,0,0.95)] p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={modalDict.close}
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/[0.04] border border-border-subtle hover:border-border-strong flex items-center justify-center text-text-secondary hover:text-white transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 mb-6 pr-8">
                <SantaAvatarSVG className="w-24 h-24 rounded-full shrink-0 border border-accent/35" />
                <div className="text-center sm:text-left">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                    BEKDEV · Profile
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-primary mt-1">
                    {siteConfig.name}
                  </h2>
                  <p className="text-sm text-text-secondary mt-1">{modalDict.role}</p>
                </div>
              </div>

              <p className="text-sm text-text-secondary leading-relaxed mb-6 pb-5 border-b border-border-subtle">
                {modalDict.intro}
              </p>

              {/* Technologies */}
              <div className="mb-5">
                <h3 className="text-[11px] font-mono uppercase tracking-wider text-text-muted mb-3">
                  {modalDict.tech_title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {MODAL_TECH.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/[0.03] border border-border-subtle text-xs text-text-primary"
                    >
                      <TechIcon name={tech} className="w-3.5 h-3.5 text-accent" />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Interests & Goals */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                {interests.length > 0 && (
                  <div className="rounded-xl bg-white/[0.025] border border-border-subtle p-4">
                    <h4 className="text-[10px] font-mono uppercase tracking-wider text-accent mb-2.5">
                      {modalDict.interests_title}
                    </h4>
                    <ul className="space-y-1.5 text-xs text-text-secondary">
                      {interests.slice(0, 4).map((item) => (
                        <li key={item}>· {item}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {goals.length > 0 && (
                  <div className="rounded-xl bg-white/[0.025] border border-border-subtle p-4">
                    <h4 className="text-[10px] font-mono uppercase tracking-wider text-accent mb-2.5">
                      {modalDict.goals_title}
                    </h4>
                    <ul className="space-y-1.5 text-xs text-text-secondary">
                      {goals.slice(0, 3).map((item) => (
                        <li key={item}>· {item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Direct Contact Actions */}
              <div className="flex flex-wrap gap-3 pt-4 border-t border-border-subtle">
                <a
                  href={siteConfig.social.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary px-5 py-2.5 rounded-xl text-xs"
                >
                  <TechIcon name="Telegram" className="w-4 h-4" />
                  <span>{modalDict.telegram_cta}</span>
                </a>
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary px-5 py-2.5 rounded-xl text-xs"
                >
                  <TechIcon name="GitHub" className="w-4 h-4" />
                  <span>{modalDict.github_cta}</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

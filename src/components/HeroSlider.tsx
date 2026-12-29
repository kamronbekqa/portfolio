'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { siteConfig } from '@/config/site';
import { DeveloperAvatar } from './DeveloperAvatar';
import { ProjectPreview } from './ProjectPreview';
import { TechIcon } from './TechIcon';

interface SlideItem {
  id: string;
  eyebrow: string;
  badge: string;
  title_first: string;
  title_last: string;
  subtitle: string;
  cta_primary: string;
  cta_secondary: string;
}

interface HeroSliderProps {
  lang: string;
  slides: SlideItem[];
  controls: {
    prev: string;
    next: string;
    pause_hint: string;
    go_to: string;
  };
  social: {
    telegram: string;
    telegram_handle: string;
    instagram: string;
    instagram_status: string;
  };
}

const SLIDE_INTERVAL = 6800;

export function HeroSlider({ lang, slides, controls, social }: HeroSliderProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % slides.length);
  }, [slides.length]);

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(next, SLIDE_INTERVAL);
    return () => window.clearInterval(timer);
  }, [paused, next]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  };

  const active = slides[index];

  const primaryHref =
    active.id === 'identity'
      ? `/${lang}/projects`
      : active.id === 'stack'
      ? `/${lang}/learning`
      : active.id === 'featured'
      ? 'https://voltmaxhub.uz'
      : `/${lang}/learning`;

  const secondaryHref =
    active.id === 'identity'
      ? `/${lang}/contact`
      : active.id === 'stack'
      ? `/${lang}/about`
      : active.id === 'featured'
      ? `/${lang}/projects`
      : `/${lang}/contact`;

  const isPrimaryExternal = primaryHref.startsWith('http');

  return (
    <section
      aria-roledescription="carousel"
      aria-label="BEKDEV Showcase"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="relative min-h-[82svh] flex flex-col justify-center pt-28 pb-12 sm:pt-32 sm:pb-14 px-5 sm:px-6 lg:px-8 overflow-hidden focus:outline-none"
    >
      {/* Dynamic Arctic Background Composition per Slide */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 transition-all duration-700">
        <div
          className="absolute inset-0 bg-dot-grid opacity-30"
          style={{
            maskImage: 'radial-gradient(ellipse 72% 65% at 50% 40%, black 10%, transparent 78%)',
            WebkitMaskImage: 'radial-gradient(ellipse 72% 65% at 50% 40%, black 10%, transparent 78%)',
          }}
        />
        <motion.div
          animate={{
            x: index === 0 ? '0%' : index === 1 ? '-14%' : index === 2 ? '10%' : '-6%',
            y: index === 2 ? '12%' : '0%',
          }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -top-40 right-[-6%] w-[680px] h-[540px] rounded-full bg-accent/[0.09] blur-[140px]"
        />
        <motion.div
          animate={{
            x: index === 1 ? '16%' : index === 3 ? '8%' : '0%',
          }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute bottom-[-22%] left-[-10%] w-[520px] h-[420px] rounded-full bg-accent-deep/[0.06] blur-[140px]"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center min-h-[430px] sm:min-h-[460px]"
          >
            {/* Left Copy Column */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                  {active.eyebrow}
                </span>
                <span className="w-6 h-px bg-border-strong" />
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-border-subtle text-[11px] font-mono text-text-secondary">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-subtle" />
                  {active.badge}
                </span>
              </div>

              <h1 className="font-display font-bold tracking-[-0.045em] leading-[0.98] text-[clamp(2.7rem,6.8vw,5.25rem)] text-text-primary mb-5">
                <span className="block">{active.title_first}</span>
                <span className="block text-ice">{active.title_last}</span>
              </h1>

              <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-xl mb-8">
                {active.subtitle}
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3 mb-8">
                {isPrimaryExternal ? (
                  <a
                    href={primaryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary px-6 py-3.5 rounded-full text-sm whitespace-nowrap"
                  >
                    <span>{active.cta_primary}</span>
                    <span>↗</span>
                  </a>
                ) : (
                  <Link
                    href={primaryHref}
                    className="btn-primary px-6 py-3.5 rounded-full text-sm whitespace-nowrap"
                  >
                    <span>{active.cta_primary}</span>
                    <span>→</span>
                  </Link>
                )}

                <Link
                  href={secondaryHref}
                  className="btn-secondary px-6 py-3.5 rounded-full text-sm whitespace-nowrap"
                >
                  {active.cta_secondary}
                </Link>
              </div>

              {/* Social Links Row on Identity Slide */}
              {active.id === 'identity' && (
                <div className="flex flex-wrap items-center gap-2.5 pt-5 border-t border-border-subtle w-full max-w-xl">
                  <a
                    href={siteConfig.social.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-accent/10 border border-accent/30 hover:border-accent/60 text-xs font-medium text-accent-bright transition-colors"
                  >
                    <TechIcon name="Telegram" className="w-3.5 h-3.5" />
                    <span>{social.telegram_handle}</span>
                  </a>

                  <span
                    aria-disabled="true"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/[0.025] border border-border-subtle text-xs text-text-muted cursor-not-allowed"
                    title={social.instagram_status}
                  >
                    <TechIcon name="Instagram" className="w-3.5 h-3.5" />
                    <span>{social.instagram}</span>
                    <span className="font-mono text-[9.5px] uppercase px-1.5 py-0.5 rounded bg-white/[0.04]">
                      {social.instagram_status}
                    </span>
                  </span>

                  <a
                    href={siteConfig.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/[0.03] border border-border-subtle hover:border-border-strong text-xs text-text-secondary hover:text-text-primary transition-colors"
                  >
                    <TechIcon name="GitHub" className="w-3.5 h-3.5" />
                    <span>@{siteConfig.githubHandle}</span>
                  </a>
                </div>
              )}
            </div>

            {/* Right Creative Composition — Distinct per Slide! */}
            <div className="lg:col-span-5 flex items-center justify-center lg:justify-end">
              {active.id === 'identity' && (
                <div className="w-full max-w-md rounded-3xl surface-card p-7 sm:p-8 flex flex-col items-center text-center relative overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="absolute -top-20 left-1/2 -translate-x-1/2 w-56 h-56 rounded-full bg-accent/15 blur-3xl pointer-events-none"
                  />
                  <div className="relative mb-5">
                    <DeveloperAvatar size="lg" interactive={false} />
                  </div>
                  <div className="relative font-mono text-[11px] text-accent tracking-wider uppercase mb-1">
                    {siteConfig.shortName} · @{siteConfig.githubHandle}
                  </div>
                  <div className="relative text-sm text-text-secondary max-w-xs leading-relaxed">
                    React · Next.js · TypeScript · Node.js · Django · PostgreSQL
                  </div>
                  <div className="relative mt-5 pt-4 border-t border-border-subtle w-full grid grid-cols-2 gap-3 text-left">
                    <div>
                      <div className="font-display text-2xl font-bold text-text-primary">64</div>
                      <div className="text-[11px] text-text-muted">GitHub Repos</div>
                    </div>
                    <div>
                      <div className="font-display text-lg font-bold text-accent mt-1">UZ · EN · RU</div>
                      <div className="text-[11px] text-text-muted">Multilingual</div>
                    </div>
                  </div>
                </div>
              )}

              {active.id === 'stack' && (
                <div className="w-full max-w-md space-y-3.5">
                  {[
                    { layer: '01 · Interface Layer', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
                    { layer: '02 · Service & API Layer', items: ['Node.js', 'Express.js', 'Python', 'Django REST'] },
                    { layer: '03 · Data & Delivery', items: ['PostgreSQL', 'Prisma ORM', 'MongoDB', 'Netlify'] },
                  ].map((row, rIdx) => (
                    <motion.div
                      key={row.layer}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: rIdx * 0.08 }}
                      className="surface-card rounded-2xl p-5"
                    >
                      <div className="font-mono text-[10px] uppercase tracking-wider text-accent mb-3">
                        {row.layer}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {row.items.map((tech) => (
                          <span
                            key={tech}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-border-subtle text-xs text-text-primary"
                          >
                            <TechIcon name={tech} className="w-3.5 h-3.5 text-accent" />
                            <span>{tech}</span>
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {active.id === 'featured' && (
                <div className="w-full max-w-md rounded-2xl overflow-hidden border border-border-strong shadow-2xl bg-bg-card">
                  <ProjectPreview id="voltmaxhub" label="voltmaxhub.uz" />
                </div>
              )}

              {active.id === 'ambitions' && (
                <div className="w-full max-w-md rounded-3xl surface-card p-6 sm:p-7 space-y-4 relative overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-accent/10 to-transparent pointer-events-none"
                  />
                  {[
                    { code: 'TS', label: 'TypeScript & Next.js App Router', state: 'Core Focus' },
                    { code: 'PG', label: 'PostgreSQL & Prisma ORM', state: 'Practicing' },
                    { code: 'DJ', label: 'Django REST & HTMX Systems', state: 'Building With' },
                    { code: 'UI', label: 'Accessible Winter Dark Motion', state: 'Always Refining' },
                  ].map((item) => (
                    <div
                      key={item.code}
                      className="relative flex items-center justify-between gap-3 rounded-xl bg-bg-primary/65 border border-border-subtle px-4 py-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-8 h-8 rounded-lg bg-accent/15 border border-accent/30 font-mono text-[11px] font-bold text-accent flex items-center justify-center shrink-0">
                          {item.code}
                        </span>
                        <span className="text-xs sm:text-sm text-text-primary truncate">{item.label}</span>
                      </div>
                      <span className="font-mono text-[10px] text-text-muted shrink-0 hidden sm:inline">
                        {item.state}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Slider Controls Bar */}
        <div className="mt-10 pt-6 border-t border-border-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          {/* Progress Indicators */}
          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            {slides.map((slide, sIdx) => {
              const isActive = sIdx === index;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setIndex(sIdx)}
                  aria-label={`${controls.go_to} ${sIdx + 1}: ${slide.title_first}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative h-1.5 rounded-full overflow-hidden transition-all duration-300 ${
                    isActive ? 'w-14 bg-white/15' : 'w-6 bg-white/10 hover:bg-white/25'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      key={`${index}-${paused}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: paused ? 0.35 : 1 }}
                      transition={{ duration: paused ? 0.2 : SLIDE_INTERVAL / 1000, ease: 'linear' }}
                      className="block h-full w-full origin-left bg-accent"
                    />
                  )}
                </button>
              );
            })}
            <span className="ml-2 font-mono text-[11px] text-text-muted">
              0{index + 1} / 0{slides.length}
            </span>
          </div>

          {/* Prev / Next Arrows */}
          <div className="flex items-center gap-2.5">
            <span className="hidden lg:inline text-[10px] font-mono uppercase tracking-wider text-text-muted mr-1">
              {paused ? 'Paused' : controls.pause_hint}
            </span>
            <button
              type="button"
              onClick={prev}
              aria-label={controls.prev}
              className="w-10 h-10 rounded-full bg-white/[0.03] border border-border-subtle hover:border-accent/50 hover:bg-accent/10 flex items-center justify-center text-text-secondary hover:text-white transition-all"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={next}
              aria-label={controls.next}
              className="w-10 h-10 rounded-full bg-white/[0.03] border border-border-subtle hover:border-accent/50 hover:bg-accent/10 flex items-center justify-center text-text-secondary hover:text-white transition-all"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
